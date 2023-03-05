import {
  map,
  many,
  many1,
  type Parser,
  sequence,
  token,
  not,
  prefix,
  section,
  iterableInput,
  option,
  surrounded,
  separatedBy,
  choice,
  lazy,
  type Input,
} from "@raviqqe/parsdown";
import * as cssSelect from "css-select";
import { type ChildNode, type Element } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { compact, flattenDeep } from "lodash";
import { removeAnnotations } from "./normalization";
import {
  type IAttribute,
  type IEtymology,
  type IPartOfSpeech,
  type IPartOfSpeechDefinition,
  type IWordDefinition,
  normalizeText,
} from "@/domain";

interface ILanguage {
  id: string;
  etymologies: IEtymology[];
}

const multiLineSeparator = " / ";
const englishId = "English";

export const parse = (html: string): IWordDefinition | null => {
  const node = parseDocument(html).firstChild;

  if (!isElement(node)) {
    return null;
  }

  const language = page()(nodeInput(node.firstChild)).find(
    ({ id }) => id === englishId
  );

  return language ? { etymologies: language.etymologies } : null;
};

const page = (): Parser<ChildNode, ILanguage[]> => many(language());

const language = (): Parser<ChildNode, ILanguage> =>
  map(
    prefix(
      many(not(languageHead())),
      section(
        languageHead(),
        choice(
          map(
            sequence<ChildNode, [string | null, IEtymology[]]>(
              option(pronunciation()),
              many1(etymology())
            ),
            ([defaultPronunciation, etymologies]) =>
              etymologies.map((etymology) => ({
                ...etymology,
                pronunciation: etymology.pronunciation ?? defaultPronunciation,
              }))
          ),
          map(unwrappedEtymology(), (etymology) => [etymology])
        )
      )
    ),
    ([node, etymologies]) => {
      const span = cssSelect.selectOne("span[id]", node);

      if (!span || !isElement(span)) {
        throw new Error("Failed to parse language");
      }

      const id = domutils.getAttributeValue(span, "id");

      if (!id) {
        throw new Error("Failed to parse language ID");
      }

      return { etymologies, id };
    }
  );

const languageHead = () =>
  token(
    (node: ChildNode) =>
      hasTag(node, "h2") && !!cssSelect.selectOne("span[id]", node)
  );

export const etymology = (): Parser<ChildNode, IEtymology> =>
  map(
    prefix(
      many(not(etymologyHead())),
      section(etymologyHead(), unwrappedEtymology())
    ),
    ([, etymology]) => etymology
  );

const unwrappedEtymology = (): Parser<ChildNode, IEtymology> =>
  map(
    sequence(option(pronunciation()), many(partOfSpeech())),
    ([pronunciation, partsOfSpeech]): IEtymology => {
      const word = partsOfSpeech[0]?.word;

      if (!word) {
        throw new Error("Word not defined");
      }

      return {
        partsOfSpeech: partsOfSpeech.map(({ partOfSpeech }) => partOfSpeech),
        pronunciation,
        word,
      };
    }
  );

const etymologyHead = (): Parser<ChildNode, unknown> =>
  token(
    (node: ChildNode) =>
      hasTag(node, "h3") && !!cssSelect.selectOne('span[id^="Etymology"]', node)
  );

export const word = (): Parser<
  ChildNode,
  { word: string; attributes: IAttribute[] }
> =>
  map(
    prefix(
      many(blankNode()),
      inner(
        element((node: ChildNode) => hasTag(node, "p")),
        prefix(
          many(blank()),
          sequence(
            element(
              (node: ChildNode) =>
                hasTag(node, "strong") &&
                isElement(node) &&
                !!domutils
                  .getAttributeValue(node, "class")
                  ?.split(" ")
                  .includes("headword")
            ),
            option(wordAttributes())
          )
        )
      )
    ),
    ([element, attributes]) => ({
      attributes: attributes ?? [],
      word: domutils.textContent(element),
    })
  );

const query =
  (query: string): Parser<ChildNode, Element> =>
  (input) => {
    const node = input.next();

    if (!node) {
      throw new Error("Unexpected end of stream");
    }

    const element = cssSelect.selectOne(query, node);

    if (!element || !isElement(element)) {
      throw new Error("Element not found");
    }

    return element;
  };

export const wordAttributes = (): Parser<ChildNode, IAttribute[]> =>
  surrounded(
    skipTo(leftParenthesis()),
    separatedBy(wordAttribute(), comma()),
    rightParenthesis()
  );

export const wordAttribute = (): Parser<ChildNode, IAttribute> =>
  map(
    sequence(
      wordAttributeName(),
      many(
        choice(
          parentheses(),
          not<ChildNode>(choice(leftParenthesis(), rightParenthesis(), comma()))
        )
      )
    ),
    ([name, values]) => ({
      name,
      value:
        normalizeText(
          normalizeText(values.map(domutils.textContent).join("")).replace(
            /[(),]*$/,
            ""
          )
        ) || null,
    })
  );

const wordAttributeName = (): Parser<ChildNode, string> =>
  map(
    token((node: ChildNode) => hasTag(node, "i")),
    (name) => normalizeText(domutils.textContent(name))
  );

const pronunciation = (): Parser<ChildNode, string | null> =>
  map(
    prefix(
      many(not(choice(pronunciationHead(), etymologyHead()))),
      section(pronunciationHead(), skipTo(pronunciationList()))
    ),
    ([, pronunciation]) => pronunciation
  );

const pronunciationList = (): Parser<ChildNode, string | null> =>
  map(
    token((node: ChildNode) => hasTag(node, "ul")),
    (node) => {
      const element = cssSelect.selectOne('span[class="IPA"]', node);

      return element ? domutils.textContent(element) : null;
    }
  );

const pronunciationHead = () =>
  token(
    (node: ChildNode) =>
      hasAnyTag(node, ["h3", "h4"]) &&
      !!cssSelect.selectOne('span[id^="Pronunciation"]', node)
  );

export const partOfSpeech = (): Parser<
  ChildNode,
  { word: string; partOfSpeech: IPartOfSpeech }
> =>
  map(
    prefix(
      many(not(sequence(partOfSpeechHead(), word()))),
      section(partOfSpeechHead(), sequence(word(), definitions()))
    ),
    ([partOfSpeech, [{ word, attributes }, definitions]]) => ({
      partOfSpeech: {
        attributes,
        definitions,
        partOfSpeech,
      },
      word,
    })
  );

const partOfSpeechHead = (): Parser<ChildNode, string> =>
  map(
    token(
      (node: ChildNode) =>
        hasAnyTag(node, ["h3", "h4"]) && !!getPartOfSpeechNode(node)
    ),
    (node) => {
      const element = getPartOfSpeechNode(node);

      if (!element) {
        throw new Error("Empty element");
      }

      return domutils.textContent(element).toLowerCase();
    }
  );

const getPartOfSpeechNode = (node: ChildNode): ChildNode | null =>
  cssSelect.selectOne('span[class="mw-headline"]', node);

const definitions = (): Parser<ChildNode, IPartOfSpeechDefinition[]> =>
  inner(
    skipTo(element((element) => hasTag(element, "ol"))),
    many(definition())
  );

const definition = (): Parser<ChildNode, IPartOfSpeechDefinition> =>
  inner(
    skipTo(
      element((element) => hasTag(element, "li") && element.children.length > 0)
    ),
    map(
      sequence(
        many(blank()),
        option(definitionAttributes()),
        description(),
        option(examples()),
        lazy(() => option(definitions()))
      ),
      ([, attributes, description, examples, subDefinitions]) => ({
        attributes: attributes ?? [],
        description,
        examples: examples ?? [],
        subDefinitions: subDefinitions ?? [],
      })
    )
  );

const definitionAttributes = (): Parser<ChildNode, IAttribute[]> =>
  surrounded(
    skipTo(leftParenthesis()),
    inner(
      element(
        (node) => domutils.getAttributeValue(node, "class") === "ib-content"
      ),
      separatedBy(definitionAttribute(), comma())
    ),
    rightParenthesis()
  );

const definitionAttribute = (): Parser<ChildNode, IAttribute> =>
  map(many(not<ChildNode>(comma())), (nodes) => ({
    name: convertNodesToText(nodes),
    value: null,
  }));

const description = (): Parser<ChildNode, string> =>
  map(
    many1(token((node) => !hasAnyTag(node, ["dl", "ol", "ul"]))),
    convertNodesToText
  );

const examples = (): Parser<ChildNode, string[]> =>
  inner(
    skipTo(element((element) => hasTag(element, "ul"))),
    map(many(example()), compact)
  );

const example = (): Parser<ChildNode, string | null> =>
  map(skipTo(token((node: ChildNode) => hasTag(node, "li"))), (node) => {
    const element = cssSelect.selectOne("dl", node);

    return isElement(element)
      ? normalizeText(
          element.children
            .filter((node) => hasTag(node, "dd"))
            .map((node) =>
              normalizeText(removeAnnotations(domutils.textContent(node)))
            )
            .join(multiLineSeparator)
        ) || null
      : null;
  });

const inner = <V>(
  parent: Parser<ChildNode, Element>,
  child: Parser<ChildNode, V>
): Parser<ChildNode, V> =>
  map(parent, (element) => child(nodeInput(element.firstChild)));

const skipTo = <V>(parser: Parser<ChildNode, V>) =>
  prefix(many(not(parser)), parser);

const blankNode = () =>
  token(
    (node: ChildNode) => node.type === ElementType.Text || hasTag(node, "div")
  );

export const parentheses = (): Parser<ChildNode, ChildNode[]> =>
  map(
    sequence(
      leftParenthesis(),
      many(
        choice(
          lazy(() => parentheses()),
          not(rightParenthesis())
        )
      ),
      rightParenthesis()
    ),
    flattenDeep
  );

const leftParenthesis = () => text("(");

const rightParenthesis = () => text(")");

const comma = () => text(",");

const blank = () => text("");

const text = (text: string): Parser<ChildNode, ChildNode> =>
  token((node: ChildNode) => domutils.textContent(node).trim() === text);

const element = (
  test: (element: Element) => boolean
): Parser<ChildNode, Element> =>
  map(
    token((node: ChildNode) => isElement(node)),
    (node) => {
      if (!isElement(node)) {
        throw new Error("Not element");
      } else if (!test(node)) {
        throw new Error("Invalid element");
      }

      return node;
    }
  );

const hasAnyTag = (node: ChildNode, tags: string[]): boolean =>
  node.type === ElementType.Tag && tags.includes(node.tagName);

const hasTag = (node: ChildNode, tag: string): boolean =>
  hasAnyTag(node, [tag]);

const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;

const convertNodesToText = (nodes: ChildNode[]): string =>
  normalizeText(removeAnnotations(nodes.map(domutils.textContent).join("")));

export const nodeInput = (node: ChildNode | null): Input<ChildNode> =>
  iterableInput<ChildNode>({
    [Symbol.iterator]: () => ({
      next: () => {
        if (!node) {
          return { done: true, value: undefined };
        }

        const value = node;

        node = node.next;

        return { done: false, value };
      },
    }),
  });
