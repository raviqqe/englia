import { IWordDefinition } from "@/domain";
import { parseDocument } from "htmlparser2";
import { ChildNode } from "domhandler";
import * as domutils from "domutils";
import * as cssSelect from "css-select";

interface IResult<T> {
  node: ChildNode | null; value: T
}

export const parse = (htmlString: string): IWordDefinition[] => {
  let node = parseDocument(htmlString).firstChild;

  if (!node?.next) {
    return [];
  }

  const [, wordDefinitions] = parseLanguage(node.next, "English");

  return wordDefinitions ?? []
};

const parseLanguage = (node: ChildNode, languageId: string): IResult< IWordDefinition[]> => {
  return { node: null, value: []};
};
