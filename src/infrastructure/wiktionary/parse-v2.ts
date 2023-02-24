import {
  map,
  many,
  many1,
  Parser,
  sequence,
  token,
  not,
  prefix,
  section,
  iterableInput,
  parallel,
  option,
  surrounded,
  separatedBy,
  choice,
  lazy,
} from "@raviqqe/parsdown";
import * as cssSelect from "css-select";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { compact } from "lodash";
import { removeAnnotations } from "./normalization";
import {
  IAttribute,
  IEtymology,
  IPartOfSpeech,
  IPartOfSpeechDefinition,
  IWordDefinition,
  normalizeText,
} from "@/domain";

interface ILanguage {
  id: string;
  etymologies: IEtymology[];
}

const englishId = "English";

export const parse = (html: string): IWordDefinition | null => {
  const node = parseDocument(html).firstChild;

  if (!isElement(node)) {
    return null;
  }

  const language = page()(iterableInput(iterateNodes(node.firstChild))).find(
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
    ([node, etymologies]): ILanguage => {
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
    ([, etymology]): IEtymology => etymology
  );

const unwrappedEtymology = (): Parser<ChildNode, IEtymology> =>
  map(
    sequence(
      option<ChildNode, string | null>(pronunciation()),
      many(partOfSpeech())
    ),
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

const word = (): Parser<
  ChildNode,
  { word: string; attributes: IAttribute[] }
> => {
  const parseAttributes = option(attributes());

  return map(prefix(many(textNode()), wordHead()), (node) => {
    const wordNode = getWordNode(node);

    if (!wordNode || !isElement(node)) {
      throw new Error("Word element not found");
    }

    return {
      attributes:
        parseAttributes(iterableInput(iterateNodes(node.firstChild))) ?? [],
      word: domutils.textContent(wordNode),
    };
  });
};

const wordHead = () =>
  token((node: ChildNode) => hasTag(node, "p") && !!getWordNode(node));

const getWordNode = (node: ChildNode): ChildNode | null =>
  cssSelect.selectOne('strong[class~="headword"]', node);

export const attributes = (): Parser<ChildNode, IAttribute[]> =>
  surrounded(
    skipTo(leftParenthesis()),
    separatedBy(attribute(), comma()),
    rightParenthesis()
  );

const attribute = (): Parser<ChildNode, IAttribute> =>
  map(
    section(attributeName(), many(not(choice(rightParenthesis(), comma())))),
    ([name, values]) => ({
      name,
      value:
        normalizeText(
          normalizeText(
            values.map((value) => domutils.textContent(value)).join("")
          ).replace(/[(),]*$/, "")
        ) || null,
    })
  );

const attributeName = (): Parser<ChildNode, string> =>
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
      word,
      partOfSpeech: {
        attributes,
        definitions,
        partOfSpeech,
      },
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

const definitions = (): Parser<ChildNode, IPartOfSpeechDefinition[]> => {
  const parseDefinitions = many(definition());

  return map(skipTo(element((element) => hasTag(element, "ol"))), (node) => {
    return parseDefinitions(iterableInput(iterateNodes(node.firstChild)));
  });
};

const definition = (): Parser<ChildNode, IPartOfSpeechDefinition> => {
  const parseExamples = option(examples());
  const parseDefinitions = lazy(() => option(definitions()));

  return map(
    skipTo(
      element((element) => hasTag(element, "li") && element.children.length > 0)
    ),
    (element): IPartOfSpeechDefinition => {
      let node = element.firstChild;
      let description = "";

      while (node && !hasAnyTag(node, ["dl", "ol", "ul"])) {
        description += domutils.textContent(node);
        node = node.next;
      }

      return {
        description: normalizeText(removeAnnotations(description)),
        examples: parseExamples(iterableInput(iterateNodes(node))) ?? [],
        subDefinitions:
          parseDefinitions(iterableInput(iterateNodes(node))) ?? [],
      };
    }
  );
};

const examples = (): Parser<ChildNode, string[]> => {
  const parseExamples = many(example());

  // TODO Refactor removing compact.
  return map(skipTo(element((element) => hasTag(element, "ul"))), (element) => {
    return compact(
      parseExamples(iterableInput(iterateNodes(element.firstChild)))
    );
  });
};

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
            .join(" / ")
        ) || null
      : null;
  });

const skipTo = <V>(parser: Parser<ChildNode, V>) =>
  prefix(many(not(parser)), parser);

const textNode = () =>
  token((node: ChildNode) => node.type === ElementType.Text);

const leftParenthesis = () => text("(");

const rightParenthesis = () => text(")");

const comma = () => text(",");

const text = (text: string): Parser<ChildNode, unknown> =>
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

export const iterateNodes = (node: ChildNode | null): Iterable<ChildNode> => ({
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
