import { IWordDefinition } from "@/domain";
import { parseDocument } from "htmlparser2";
import * as domutils from "domutils";
import * as cssSelect from "css-select";

export const parse = (htmlString: string): IWordDefinition[] => {
  let node = parseDocument(htmlString).firstChild;

  if (!node) {
    return [];
  }

  node = parseEnglish(domutils.getChildren(node));

  if (!node) {
    return [];
  }

  return []
};

const parseEnglish = (node: ChildNode): ChildNode => {
  return {} as any;
};
