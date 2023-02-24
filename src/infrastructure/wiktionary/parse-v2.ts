import * as domutils from "domutils";
import {
  map,
  many,
  Parser,
  sequence,
  token,
  not,
  prefix,
  section,
  iterableInput,
  head,
  parallel,
} from "@raviqqe/parcom";
import * as cssSelect from "css-select";
import {
  IAttribute,
  IEtymology,
  IWordDefinition,
  normalizeText,
} from "@/domain";
import { ElementType, parseDocument } from "htmlparser2";
import { ChildNode, Element } from "domhandler";
import { identity } from "lodash";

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

const page = (): Parser<ChildNode, ILanguage[]> =>
  prefix(many(not(languageHead())), many(language()));

const language = (): Parser<ChildNode, ILanguage> =>
  map(
    prefix(
      many(not(languageHead())),
      section(languageHead(), many(etymology()))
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

const etymology = (): Parser<ChildNode, IEtymology> => {
  return map(
    prefix(
      many(not(etymologyHead())),
      section(
        etymologyHead(),
        sequence(many(not(word())), word(), parallel(pronunciation()))
      )
    ),
    ([, [, word, [pronunciation]]]): IEtymology => {
      return {
        word,
        pronunciation,
        partsOfSpeech: [],
      };
    }
  );
};

const etymologyHead = (): Parser<ChildNode, ChildNode> =>
  token(
    (node: ChildNode) =>
      hasTag(node, "h3") && !!cssSelect.selectOne('span[id^="Etymology"]', node)
  );

const word = (): Parser<ChildNode, string> =>
  map(
    token((node: ChildNode) => hasTag(node, "p") && !!getWordNode(node)),
    (word) => {
      const wordNode = getWordNode(word);

      if (!wordNode) {
        throw new Error("Word node not found");
      }

      return domutils.textContent(wordNode);
    }
  );

const getWordNode = (node: ChildNode): ChildNode | null =>
  cssSelect.selectOne('strong[class~="headword"]', node);

const attribute = (): Parser<ChildNode, IAttribute> => {
  return map(
    prefix(
      token((node: ChildNode) =>
        ["(", ","].includes(domutils.textContent(node))
      ),
      section(attributeName(), many(not(head())))
    ),
    ([name, values]) => ({
      name,
      value: normalizeText(
        normalizeText(
          values.map((value) => domutils.textContent(value)).join()
        ).replace(/[(),]*$/, "")
      ),
    })
  );
};

const attributeName = (): Parser<ChildNode, string> =>
  map(
    token((node: ChildNode) => hasTag(node, "i")),
    (key) => normalizeText(domutils.textContent(key))
  );

const pronunciation = (): Parser<ChildNode, string | null> =>
  map(
    prefix(
      sequence(
        many(not(pronunciationHead())),
        pronunciationHead(),
        not(ipaPronunciation())
      ),
      ipaPronunciation()
    ),
    (pronunciation) => pronunciation
  );

const ipaPronunciation = (): Parser<ChildNode, string | null> =>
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
      !!cssSelect.selectOne('span[id="Pronunciation"]', node)
  );

const iterateNodes = (node: ChildNode | null): Iterable<ChildNode> => {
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

const hasAnyTag = (node: ChildNode, tags: string[]): boolean =>
  node.type === ElementType.Tag && tags.includes(node.tagName);

const hasTag = (node: ChildNode, tag: string): boolean =>
  hasAnyTag(node, [tag]);

const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;
