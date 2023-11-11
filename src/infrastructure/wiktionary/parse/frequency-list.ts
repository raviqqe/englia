import * as cssSelect from "css-select";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { isString } from "@raviqqe/loscore";

export const parseFrequencyList = (xml: string): string[] => {
  const node = parseDocument(xml).firstChild?.next?.next;

  if (!node) {
    throw new Error("Not an element");
  }

  return cssSelect
    .selectAll("div[class=mw-parser-output] > p > a[href^=/wiki/]", node)
    .map(
      (node) =>
        node.type === ElementType.Tag &&
        domutils.getAttributeValue(node, "title"),
    )
    .filter(isString)
    .filter((word) => !/^wiktionary:/i.test(word));
};
