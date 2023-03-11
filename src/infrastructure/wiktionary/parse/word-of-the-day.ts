import { many, map, Parser, token } from "@raviqqe/parsdown";
import { ChildNode } from "domhandler";
import { ElementType, parseDocument } from "htmlparser2";
import { element, hasTag, inner, nodeInput, skipTo } from "./utilities";

export const parseWordsOfTheDay = (xml: string): string[] => {
  const node = parseDocument(xml).firstChild;

  if (!node) {
    throw new Error("Not an element");
  }

  return wordsOfTheDay()(nodeInput(node));
};

const wordsOfTheDay = () =>
  inner(
    element((node) => hasTag(node, "feed")),
    many(word())
  );

const word = (): Parser<ChildNode, string> =>
  inner(
    skipTo(element((element) => hasTag(element, "entry"))),
    inner(
      skipTo(element((element) => hasTag(element, "summary"))),
      map(skipTo(token((node) => node.type === ElementType.Text)), (node) =>
        node.type === ElementType.Text ? node.data : ""
      )
    )
  );
