import { many, map, type Parser, token } from "@raviqqe/parsdown";
import * as cssSelect from "css-select";
import { type ChildNode } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import {
  element,
  hasTag,
  inner,
  isElement,
  nodeInput,
  skipTo,
} from "./utility.js";

export const parseWordsOfTheDay = (xml: string): string[] => {
  const node = parseDocument(xml).firstChild;

  if (!node) {
    throw new Error("Not an element");
  }

  const words = wordsOfTheDay()(nodeInput(node));

  if (!words.length) {
    throw new Error("No words parsed");
  }

  return words;
};

const wordsOfTheDay = () =>
  inner(skipTo(element((node) => hasTag(node, "feed"))), many(word()));

const word = (): Parser<ChildNode, string> =>
  inner(
    skipTo(element((element) => hasTag(element, "entry"))),
    inner(
      skipTo(element((element) => hasTag(element, "summary"))),
      map(skipTo(token((node) => node.type === ElementType.Text)), (node) => {
        if (node.type !== ElementType.Text) {
          throw new Error("Text node expected");
        }

        const element = parseDocument(node.data).firstChild;

        if (!isElement(element)) {
          throw new Error("Invalid HTML summary");
        }

        const [span] = cssSelect.selectAll(
          'span[id="WOTD-rss-title"]',
          element,
        );

        if (!span) {
          throw new Error("Word node not found");
        }

        const word = domutils.textContent(span).trim();

        if (!word) {
          throw new Error("Word not found");
        }

        return word;
      }),
    ),
  );
