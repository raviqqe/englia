import * as domutils from "domutils";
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
import {
  IAttribute,
  IEtymology,
  IPartOfSpeech,
  IPartOfSpeechDefinition,
  IWordDefinition,
  normalizeText,
} from "@/domain";
import { ElementType, parseDocument } from "htmlparser2";
import { ChildNode, Element } from "domhandler";
import { removeAnnotations } from "./normalization";
import { compact } from "lodash";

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

  if (language) {
    return { etymologies: language.etymologies };
  }

  return null;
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

      return { id, etymologies };
    }
  );

const languageHead = () =>
  token(
    (node: ChildNode) =>
      hasTag(node, "h2") && !!cssSelect.selectOne("span[id]", node)
  );

export const etymology = (): Parser<ChildNode, IEtymology> => {
  return map(
    prefix(
      many(not(etymologyHead())),
      section(etymologyHead(), unwrappedEtymology())
    ),
    ([, etymology]): IEtymology => {
      return etymology;
    }
  );
};

const unwrappedEtymology = (): Parser<ChildNode, IEtymology> =>
  map(
    parallel(
      prefix<ChildNode, { word: string; attributes: IAttribute[] }>(
        many(not(wordHead())),
        word()
      ),
      sequence(option(pronunciation()), many(partOfSpeech()))
    ),
    ([{ word }, [pronunciation, partsOfSpeech]]): IEtymology => {
      return {
        word,
        pronunciation,
        partsOfSpeech,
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

    if (!wordNode) {
      throw new Error("Word node not found");
    } else if (!isElement(node)) {
      throw new Error("Not element");
    }

    return {
      word: domutils.textContent(wordNode),
      attributes:
        parseAttributes(iterableInput(iterateNodes(node.firstChild))) ?? [],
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

const attribute = (): Parser<ChildNode, IAttribute> => {
  return map(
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
};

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

export const partOfSpeech = (): Parser<ChildNode, IPartOfSpeech> =>
  map(
    prefix(
      many(not(sequence(partOfSpeechHead(), word()))),
      section(partOfSpeechHead(), sequence(word(), definitions()))
    ),
    ([partOfSpeech, [{ attributes }, definitions]]): IPartOfSpeech => {
      return {
        attributes,
        definitions,
        partOfSpeech,
      };
    }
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

  return map(skipTo(definitionsNode()), (node) => {
    if (!isElement(node)) {
      throw new Error("Not element");
    }

    return parseDefinitions(iterableInput(iterateNodes(node.firstChild)));
  });
};

const definitionsNode = () => token((node: ChildNode) => hasTag(node, "ol"));

const definition = (): Parser<ChildNode, IPartOfSpeechDefinition> => {
  const parseExamples = option(examples());
  const parseDefinitions = lazy(() => option(definitions()));

  return map(
    skipTo(definitionNode()),
    (node: ChildNode | null): IPartOfSpeechDefinition => {
      if (!isElement(node)) {
        throw new Error("Not element");
      }

      node = node.firstChild;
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

const definitionNode = () =>
  token(
    (node: ChildNode) =>
      hasTag(node, "li") && isElement(node) && node.children.length > 0
  );

const examples = (): Parser<ChildNode, string[]> => {
  const parseExamples = many(example());

  return map(skipTo(examplesNode()), (node) => {
    if (!isElement(node)) {
      throw new Error("Not element");
    }

    // TODO Refactor removing compact.
    return compact(parseExamples(iterableInput(iterateNodes(node.firstChild))));
  });
};

const examplesNode = () => token((node: ChildNode) => hasTag(node, "ul"));

const example = () =>
  map(skipTo(exampleNode()), (node) => {
    if (!node) {
      throw new Error("Not element");
    }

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

const exampleNode = () => token((node: ChildNode) => hasTag(node, "li"));

export const iterateNodes = (node: ChildNode | null): Iterable<ChildNode> => {
  return {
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
  };
};

const skipTo = <V>(parser: Parser<ChildNode, V>) =>
  prefix(many(not(parser)), parser);

const textNode = () =>
  token((node: ChildNode) => node.type === ElementType.Text);

const leftParenthesis = () => text("(");

const rightParenthesis = () => text(")");

const comma = () => text(",");

const text = (text: string): Parser<ChildNode, unknown> =>
  token((node: ChildNode) => domutils.textContent(node).trim() === text);

const hasAnyTag = (node: ChildNode, tags: string[]): boolean =>
  node.type === ElementType.Tag && tags.includes(node.tagName);

const hasTag = (node: ChildNode, tag: string): boolean =>
  hasAnyTag(node, [tag]);

const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;
