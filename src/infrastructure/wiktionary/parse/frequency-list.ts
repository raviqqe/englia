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
} from "./utilities";

export const parseFrequencyList = (xml: string): string[] => {
  const node = parseDocument(xml).firstChild;

  if (!node) {
    throw new Error("Not an element");
  }

  return wordsOfTheDay()(nodeInput(node));
};

const wordsOfTheDay = () =>
  inner(
    skipTo(element((node) => hasTag(node, "html"))),
    inner(
      skipTo(element((node) => hasTag(node, "body"))),
      inner(
        skipTo(
          element(
            (node) =>
              hasTag(node, "div") &&
              domutils.getAttributeValue(node, "id") === "content"
          )
        ),
        many(word())
      )
    )
  );

const word = (): Parser<ChildNode, string> =>
  inner(
    skipTo(element((element) => hasTag(element, "entry"))),
    inner(
      skipTo(element((element) => hasTag(element, "summary"))),
      map(skipTo(token((node) => node.type === ElementType.Text)), (node) => {
        if (node.type !== ElementType.Text) {
          throw new Error("Text node expected");
        }

        let element = parseDocument(node.data).firstChild;

        if (!isElement(element)) {
          throw new Error("Invalid HTML summary");
        }

        element = cssSelect.selectOne("a[title]", element);

        if (!element) {
          throw new Error("Word node not found");
        }

        const word = domutils.getAttributeValue(element, "title");

        if (!word) {
          throw new Error("Word not found");
        }

        return word;
      })
    )
  );
