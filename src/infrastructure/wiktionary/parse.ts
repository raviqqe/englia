import * as cssSelect from "css-select";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { compact } from "lodash";
import { removeAnnotations } from "./normalization";
import {
  IAttribute,
  IPartOfSpeechDefinition,
  IEtymology,
  normalizeText,
  IWordDefinition,
} from "@/domain";

const englishId = "English";

interface IRange {
  start: ChildNode;
  end: ChildNode | null; // exclusive
}

export const parse = (html: string): IWordDefinition | null => {
  const node = parseDocument(html).firstChild;

  if (!isElement(node) || !node.firstChild) {
    return null;
  }

  const range = parseLanguages({ end: null, start: node.firstChild })[
    englishId
  ];

  if (!range) {
    return null;
  }

  const defaultPronunciation = getPronunciation(range);
  const etymologies = compact(
    parseEtymologies(range).map((range) =>
      parseEtymology(range, defaultPronunciation)
    )
  );

  if (etymologies.length) {
    return { etymologies };
  }

  const etymology = parseEtymology(range, defaultPronunciation);

  if (etymology) {
    return { etymologies: [etymology] };
  }

  return null;
};

const parseLanguages = (range: IRange): Record<string, IRange> => {
  const ranges = segmentRange(
    range,
    (node) => hasTag(node, "h2") && cssSelect.selectOne("span[id]", node)
  );

  return Object.fromEntries(
    compact(
      ranges.map((range): [string, IRange] | null => {
        const node = cssSelect.selectOne("span[id]", range.start);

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
  segmentRange(range, isEtymology);

const isEtymology = (node: ChildNode) =>
  hasTag(node, "h3") && cssSelect.selectOne('span[id^="Etymology"]', node);

const parseEtymology = (
  range: IRange,
  defaultPronunciation: string | null
): IEtymology | null => {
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
    partsOfSpeech: compact(
      parsePartsOfSpeech(range).map((range) => {
        const word = getWord(range);
        const partOfSpeech = getPartOfSpeech(range);
        const definitions = compact(parseDefinitions(range).map(getDefinition));

        return word && partOfSpeech && definitions.length
          ? {
              attributes: word.attributes,
              definitions,
              partOfSpeech,
            }
          : null;
      })
    ),
    pronunciation: getPronunciation(range) ?? defaultPronunciation,
    word: word.word,
  };
};

const getWord = (
  range: IRange
): { word: string; attributes: IAttribute[] } | null => {
  const node = parseUntil(
    range,
    (node) => hasTag(node, "p") && getWordNode(node)
  );

  if (!node || node.type !== ElementType.Tag || !node.firstChild) {
    return null;
  }

  const wordNode = getWordNode(node);

  return wordNode
    ? {
        attributes: compact(
          parseAttributes({ end: null, start: node.firstChild }).map(
            getAttribute
          )
        ),
        word: domutils.textContent(wordNode),
      }
    : null;
};

const parseAttributes = (range: IRange): IRange[] =>
  segmentRange(
    range,
    (node) =>
      node.type === ElementType.Text &&
      ["(", ","].some((character) => node.data.includes(character)) &&
      node.next &&
      hasTag(node.next, "i")
  );

const getAttribute = (range: IRange): IAttribute | null => {
  let node = parseUntil(range, (node) => hasTag(node, "i"));

  if (!node) {
    return null;
  }

  const name = normalizeText(domutils.textContent(node));
  node = node.next;

  if (!node) {
    return null;
  }

  let value = "";

  while (node && node !== range.end) {
    value += domutils.textContent(node);
    node = node.next;
  }

  value = normalizeText(normalizeText(value).replace(/[(),]*$/, ""));

  return { name, value: value || null };
};

const getPronunciation = (range: IRange): string | null => {
  let node = parseUntil(
    range,
    (node) =>
      hasAnyTag(node, ["h3", "h4"]) &&
      cssSelect.selectOne('span[id="Pronunciation"]', node)
  );

  if (!node) {
    return null;
  }

  node = parseUntil({ ...range, start: node }, (node) => hasTag(node, "ul"));

  if (!node) {
    return null;
  }

  node = cssSelect.selectOne('span[class="IPA"]', node);

  return node ? domutils.textContent(node) : null;
};

const parsePartsOfSpeech = (range: IRange): IRange[] =>
  segmentRange(range, (node) => {
    if (!hasAnyTag(node, ["h3", "h4"])) {
      return false;
    }

    const sibling = parseUntil({ ...range, start: node }, (node) =>
      hasTag(node, "p")
    );

    return sibling && getWordNode(sibling);
  });

const getPartOfSpeech = (range: IRange): string | null => {
  let node = parseUntil(range, getPartOfSpeechNode);

  if (!node) {
    return null;
  }

  node = getPartOfSpeechNode(node);

  if (!node) {
    return null;
  }

  return domutils.textContent(node).toLowerCase();
};

const getPartOfSpeechNode = (node: ChildNode): ChildNode | null =>
  cssSelect.selectOne('span[class="mw-headline"]', node);

const parseDefinitions = (range: IRange): ChildNode[] => {
  let node = parseUntil(
    range,
    (node) => hasTag(node, "p") && getWordNode(node)
  );

  if (!node) {
    return [];
  }

  node = parseUntil({ ...range, start: node }, (node) => hasTag(node, "ol"));

  if (!node) {
    return [];
  }

  return parseSubDefinitions(node);
};

const parseSubDefinitions = (node: ChildNode): ChildNode[] => {
  return isElement(node)
    ? node.children.filter((node) => hasTag(node, "li"))
    : [];
};

// Definitions can be nested.
const getDefinition = (node: ChildNode): IPartOfSpeechDefinition | null => {
  if (!isElement(node) || !hasTag(node, "li") || !node.firstChild) {
    return null;
  }

  const examples = getExamples(node);
  const subDefinitions = getSubDefinitions(node);

  let element = parseUntil({ end: null, start: node.firstChild }, (node) =>
    hasAnyTag(node, ["dl", "ol", "ul"])
  );

  while (element) {
    domutils.removeElement(element);
    element = element.next;
  }

  const description = normalizeText(
    removeAnnotations(domutils.textContent(node))
  );

  if (!description) {
    return null;
  }

  return { description, examples, subDefinitions };
};

const getExamples = (node: ChildNode): string[] => {
  if (!isElement(node) || !node.firstChild) {
    return [];
  }

  const element = parseUntil({ end: null, start: node.firstChild }, (node) =>
    hasTag(node, "ul")
  );

  return isElement(element) ? compact(element.children.map(getExample)) : [];
};

const getSubDefinitions = (node: ChildNode): IPartOfSpeechDefinition[] => {
  if (!isElement(node) || !hasTag(node, "li") || !node.firstChild) {
    return [];
  }

  const element = cssSelect.selectOne("ol", node);

  return element && isElement(element) && element.firstChild
    ? compact(parseSubDefinitions(element).flatMap(getDefinition))
    : [];
};

const getExample = (node: ChildNode): string | null => {
  if (!isElement(node) || !hasTag(node, "li") || !node.firstChild) {
    return null;
  }

  const element = cssSelect.selectOne("dl", node);

  return isElement(element)
    ? normalizeText(
        element.children
          .filter((node) => hasTag(node, "dd"))
          .map((node) =>
            normalizeText(removeAnnotations(domutils.textContent(node)))
          )
          .join(" / ")
      ) || null
    : null;
};

const segmentRange = (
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
  cssSelect.selectOne('strong[class~="headword"]', node);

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

const hasAnyTag = (node: ChildNode, tags: string[]): boolean =>
  node.type === ElementType.Tag && tags.includes(node.tagName);

const hasTag = (node: ChildNode, tag: string): boolean =>
  hasAnyTag(node, [tag]);

const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;
