import { ElementType, parseDocument } from "htmlparser2";

export const parseWordsOfTheDay = (xml: string): string[] => {
  const feed = parseDocument(xml).firstChild;

  if (feed.type !== ElementType.Tag) {
    throw new Error("No feed element");
  }

  foo.firstChild;

  return;
};

const parseWordOfTheDay = (html: string): string => {
  const node = parseDocument(html).firstChild;

  return "haha";
};
