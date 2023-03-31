import * as cssSelect from "css-select";
import { ElementType, parseDocument } from "htmlparser2";
import * as domutils from "domutils";
import { compact } from "lodash-unified";

export const parseFrequencyList = (xml: string): string[] => {
  const node = parseDocument(xml).firstChild;

  if (!node) {
    throw new Error("Not an element");
  }

  return compact(
    cssSelect
      .selectAll("a[href^=/wiki/]", node)
      .map(
        (node) =>
          node.type === ElementType.Tag &&
          domutils.getAttributeValue(node, "title")
      )
  );
};
