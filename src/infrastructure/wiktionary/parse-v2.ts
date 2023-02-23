import * as domutils from "domutils";
import {
  iterableIterator,
  map,
  many,
  Parser,
  sequence,
  token,
  not,
  choice,
  prefix,
} from "@raviqqe/parcom";
import * as cssSelect from "css-select";
import { IEtymology, IWordDefinition } from "@/domain";
import { ElementType, parseDocument } from "htmlparser2";
import { ChildNode, Element } from "domhandler";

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

  const language = page()(iterableIterator(iterateNodes(node.firstChild))).find(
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
  map(sequence(languageHead(), many(etymology())), ([node, etymologies]) => {
    const span = cssSelect.selectOne("span[id]", node);

    if (!span || !isElement(span)) {
      throw new Error("Failed to parse language");
    }

    const id = domutils.getAttributeValue(span, "id");

    if (!id) {
      throw new Error("Failed to parse language ID");
    }

    return { id, etymologies };
  });

const languageHead = () =>
  token(
    (node: ChildNode) =>
      hasTag(node, "h2") && !!cssSelect.selectOne("span[id]", node)
  );

const etymology = (): Parser<ChildNode, IEtymology> => {
  const separator = choice<ChildNode, [unknown, unknown]>(
    languageHead(),
    etymologyHead()
  );

  return map(
    sequence(many(not(separator)), etymologyHead(), many(not(separator))),
    () => ({} as unknown as IEtymology)
  );
};

const etymologyHead = (): Parser<ChildNode, ChildNode> =>
  token(
    (node: ChildNode) =>
      hasTag(node, "h3") && !!cssSelect.selectOne('span[id^="Etymology"]', node)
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
