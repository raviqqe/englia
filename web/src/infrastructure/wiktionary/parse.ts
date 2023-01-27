import { IWordDefinition } from "@/domain";
import { ElementType, parseDocument } from "htmlparser2";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import * as cssSelect from "css-select";
import { compact, zip } from "lodash";

const englishId = "English";

interface IRange {
  start: ChildNode;
  end: ChildNode | null; // exclusive
}

export const parse = (html: string): IWordDefinition[] => {
  const node = parseDocument(html).firstChild;

  if (!isElement(node) || !node.firstChild) {
    return [];
  }

  const ranges = parseLanguages({ start: node.firstChild, end: null });
  const range = ranges[englishId];
  const defaultPronunciation = getPronunciation(range);

  console.log(
    parseEtymologies(range).map(
      (range) =>
        domutils.textContent(range.start) +
        " " +
        (range.end && domutils.textContent(range.end))
    )
  );

  return compact(
    parseEtymologies(range).map((range) =>
      parseEtymology(range, defaultPronunciation)
    )
  );
};

const parseLanguages = (range: IRange): Record<string, IRange> => {
  const ranges = segmentNodes(
    range,
    (node) => hasTag(node, "h2") && cssSelect.selectOne(`span[id]`, node)
  );

  return Object.fromEntries(
    ranges
      .map((range) => {
        const node = cssSelect.selectOne(`span[id]`, range.start);

        if (!isElement(node)) {
          throw new Error("Language node not defined");
        }

        return [domutils.getAttributeValue(node, "id"), range];
      })
      .filter(Boolean)
  );
};

const parseEtymologies = (range: IRange): IRange[] => {
  return segmentNodes(
    range,
    (node) =>
      hasTag(node, "h3") && cssSelect.selectOne(`span[id^="Etymology"]`, node)
  );
};

const isEtymology = (node: ChildNode) =>
  hasTag(node, "h3") && cssSelect.selectOne(`span[id^="Etymology"]`, node);

const parseEtymology = (
  range: IRange,
  commonPronunciation: string | null
): IWordDefinition | null => {
  const node = parseUntil(range, (node) => !isEtymology(node));

  if (!node) {
    return null;
  }

  range = { start: node, end: range.end };

  const word = getWord(range);

  if (!word) {
    return null;
  }

  return {
    meanings: parsePartOfSpeeches(range)
      .map((range) => ({
        definitions: parseDefinitions(range).map((node) => ({
          description: getDefinition(node),
        })),
        partOfSpeech: getPartOfSpeech(range),
      }))
      .filter((meaning) => meaning.definitions.length),
    phonetic: getPronunciation(range) ?? commonPronunciation,
    word,
  };
};

const getWord = (range: IRange): string | null => {
  let node = parseUntil(
    range,
    (node) => hasTag(node, "p") && getWordNode(node)
  );

  if (!node) {
    return null;
  }

  node = getWordNode(node);

  if (!node) {
    throw new Error("Word not defined");
  }

  return domutils.textContent(node);
};

const getPronunciation = (range: IRange): string | null => {
  let node = parseUntil(
    range,
    (node) =>
      hasTag(node, "h3") &&
      cssSelect.selectOne(`span[id="Pronunciation"]`, node)
  );

  if (!node) {
    return null;
  }

  node = parseUntil({ start: node, end: range.end }, (node) =>
    hasTag(node, "ul")
  );
  node = cssSelect.selectOne(`span[class="IPA"]`, node);

  if (!node) {
    return null;
  }

  return domutils.textContent(node);
};

const parsePartOfSpeeches = (range: IRange): IRange[] => {
  return segmentNodes(range, (node) => {
    if (!hasTag(node, ["h3", "h4"])) {
      return false;
    }

    const sibling = parseUntil({ start: node, end: range.end }, (node) =>
      hasTag(node, "p")
    );

    return sibling && getWordNode(sibling);
  });
};

const getPartOfSpeech = (range: IRange): string => {
  let node = parseUntil(range, getPartOfSpeechNode);

  if (!node) {
    throw new Error("Part of speech not defined");
  }

  node = getPartOfSpeechNode(node);

  if (!node) {
    throw new Error("Part of speech not defined");
  }

  return domutils.textContent(node).toLowerCase();
};

const getPartOfSpeechNode = (node: ChildNode): ChildNode | null =>
  cssSelect.selectOne(`span[class="mw-headline"]`, node);

const parseDefinitions = (range: IRange): ChildNode[] => {
  let node = parseUntil(
    range,
    (node) => hasTag(node, "p") && getWordNode(node)
  );

  if (!node) {
    return [];
  }

  node = parseUntil({ start: node, end: range.end }, (node) =>
    hasTag(node, "ol")
  );

  return isElement(node)
    ? node.children.filter((node) => hasTag(node, "li"))
    : [];
};

const getDefinition = (node: ChildNode): string => {
  if (node.type !== ElementType.Tag) {
    throw new Error("Invalid definition node type");
  }

  let element =
    node.children.find(
      (node) =>
        node.type === ElementType.Tag && ["ol", "ul"].includes(node.tagName)
    ) ?? null;

  while (element) {
    domutils.removeElement(element);
    element = element.next;
  }

  return domutils.textContent(node);
};

const segmentNodes = (
  range: IRange,
  test: (node: ChildNode) => unknown
): IRange[] => {
  const ranges = [];
  let node: ChildNode | null = range.start;

  while (node && node !== range.end && !test(node)) {
    node = node.next;
  }

  while (node && node !== range.end) {
    const start = node;
    node = node.next;

    while (node && node !== range.end && !test(node)) {
      node = node.next;
    }

    ranges.push({ start, end: node });
  }

  return ranges;
};

const getWordNode = (node: ChildNode): ChildNode | null => {
  return cssSelect.selectOne(`strong[class~="headword"]`, node);
};

const parseUntil = (
  range: IRange,
  test: (node: ChildNode) => unknown
): ChildNode | null => {
  let node: ChildNode | null = range.start;

  while (node && node !== range.end) {
    if (test(node)) {
      return node;
    }

    node = node.next;
  }

  return null;
};

const hasTag = (node: ChildNode, tag: string | string[]): boolean => {
  const tags = typeof tag === "string" ? [tag] : tag;

  return node.type === ElementType.Tag && tags.includes(node.tagName);
};

const isElement = (node: ChildNode | null): node is Element => {
  return node?.type === ElementType.Tag;
};
