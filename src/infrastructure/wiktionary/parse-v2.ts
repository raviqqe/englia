import {
  any,
  iterableIterator,
  map,
  many,
  Parser,
  sequence,
  token,
} from "@raviqqe/parcom";
import * as cssSelect from "css-select";
import { IEtymology, IWordDefinition } from "@/domain";
import { ElementType, parseDocument } from "htmlparser2";
import { ChildNode } from "domhandler";

export const parse = (html: string): IWordDefinition | null => {
  const node = parseDocument(html).firstChild;
  page()(iterableIterator(iterateNodes(node)));

  return null;
};

const page = (): Parser<ChildNode, IEtymology[][]> => many(language());

const language = (): Parser<ChildNode, IEtymology[]> =>
  map(
    sequence<ChildNode, [ChildNode, IEtymology[]]>(
      token(
        (node: ChildNode) =>
          hasTag(node, "h2") && !!cssSelect.selectOne("span[id]", node)
      ),
      many(etymology())
    ),
    ([, etymologies]) => etymologies
  );

const etymology = (): Parser<ChildNode, IEtymology> =>
  map(
    sequence(etymologyHeadline, many(not(etymologyHeadline))),
    () => undefined as unknown as IEtymology
  );

const etymologyHeadline = (): Parser<ChildNode, ChildNode> =>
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
