import * as cssSelect from "css-select";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { compact } from "lodash";
import { IWordDefinition } from "@/domain";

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

  const ranges = parseLanguages({ end: null, start: node.firstChild });
  const range = ranges[englishId];
  const defaultPronunciation = getPronunciation(range);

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
    compact(
      ranges.map((range): [string, IRange] | null => {
        const node = cssSelect.selectOne(`span[id]`, range.start);

        if (!isElement(node)) {
          return null;
        }

        const id = domutils.getAttributeValue(node, "id");

        if (!id) {
          return null;
        }

        return [id, range];
      })
    )
  );
};

const parseEtymologies = (range: IRange): IRange[] =>
  segmentNodes(
    range,
    (node) =>
      hasTag(node, "h3") && cssSelect.selectOne(`span[id^="Etymology"]`, node)
  );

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

  range = { ...range, start: node };

  const word = getWord(range);

  if (!word) {
    return null;
  }

  return {
    meanings: parsePartsOfSpeech(range)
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
    return null;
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

  node = parseUntil({ ...range, start: node }, (node) => hasTag(node, "ul"));
  node = cssSelect.selectOne(`span[class="IPA"]`, node);

  if (!node) {
    return null;
  }

  return domutils.textContent(node);
};

const parsePartsOfSpeech = (range: IRange): IRange[] =>
  segmentNodes(range, (node) => {
    if (!hasAnyTag(node, ["h3", "h4"])) {
      return false;
    }

    const sibling = parseUntil({ ...range, start: node }, (node) =>
      hasTag(node, "p")
    );

    return sibling && getWordNode(sibling);
  });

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

  node = parseUntil({ ...range, start: node }, (node) => hasTag(node, "ol"));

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

    ranges.push({ end: node, start });
  }

  return ranges;
};

const getWordNode = (node: ChildNode): ChildNode | null =>
  cssSelect.selectOne(`strong[class~="headword"]`, node);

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

const hasAnyTag = (node: ChildNode, tags: string[]): boolean => {
  return node.type === ElementType.Tag && tags.includes(node.tagName);
};

const hasTag = (node: ChildNode, tag: string): boolean =>
  hasAnyTag(node, [tag]);

const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;
