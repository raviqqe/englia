import {
  type Input,
  iterableInput,
  many,
  map,
  not,
  type Parser,
  prefix,
  token,
} from "@raviqqe/parsdown";
import { type ChildNode, type Element } from "domhandler";
import * as domutils from "domutils";
import { ElementType } from "htmlparser2";
import { removeAnnotations } from "../normalization";
import { normalizeText } from "@/domain";

export const element = (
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

export const inner = <V>(
  parent: Parser<ChildNode, Element>,
  child: Parser<ChildNode, V>
): Parser<ChildNode, V> =>
  map(parent, (element) => child(nodeInput(element.firstChild)));

export const skipTo = <V>(parser: Parser<ChildNode, V>): Parser<ChildNode, V> =>
  prefix(many(not(parser)), parser);

export const hasAnyTag = (node: ChildNode, tags: string[]): boolean =>
  node.type === ElementType.Tag && tags.includes(node.tagName);

export const hasTag = (node: ChildNode, tag: string): boolean =>
  hasAnyTag(node, [tag]);

export const hasClass = (element: Element, className: string): boolean =>
  !!domutils
    .getAttributeValue(element, "class")
    ?.split(" ")
    .includes(className);

export const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;

export const convertNodesToText = (nodes: ChildNode[]): string =>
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
