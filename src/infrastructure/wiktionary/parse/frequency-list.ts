import * as cssSelect from "css-select";
import { ElementType, parseDocument } from "htmlparser2";
import * as domutils from "domutils";
import { compact } from "lodash-unified";

export const parseFrequencyList = (xml: string): string[] => {
  const node = parseDocument(xml).firstChild?.next?.next;

  if (!node) {
    throw new Error("Not an element");
  }

  return compact(
    cssSelect
      .selectAll("div[class=mw-parser-output] > p > a[href^=/wiki/]", node)
      .map(
        (node) =>
          node.type === ElementType.Tag &&
          domutils.getAttributeValue(node, "title")
      )
      .filter((word) => !/^wiktionary:/i.test(word))
  );
};
