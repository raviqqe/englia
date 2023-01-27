import { IWordDefinition } from "@/domain";
import { ElementType, parseDocument } from "htmlparser2";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import * as cssSelect from "css-select";
import { zip } from "lodash";

interface IRange {
  start: ChildNode;
  end: ChildNode | null;
}

export const parse = (html: string): IWordDefinition[] => {
  const node = parseDocument(html).firstChild;

  if (!node) {
    return [];
  }

  const englishNodes = parseEnglish(domutils.getChildren(node));
  const commonPronunciation = getPronunciation(englishNodes, "h3");

  return parseEtymologies(englishNodes).map((nodes) =>
    parseEtymology(nodes, commonPronunciation)
  );
};

const parseEnglish = (nodes: ChildNode[]): ChildNode[] => {
  return (
    segmentNodes(nodes.filter((node) => hasTag(node, "h2"))).find((nodes) =>
      nodes.some(
        (node) =>
          hasTag(node, "h2") && cssSelect.selectOne(`span[id="English"]`, node)
      )
    ) ?? []
  );
};

const parseEtymologies = (nodes: ChildNode[]): ChildNode[][] => {
  return segmentNodes(
    nodes.filter(
      (node) =>
        hasTag(node, "h3") && domutils.textContent(node).includes("Etymology")
    )
  );
};

const parseEtymology = (
  nodes: ChildNode[],
  commonPronunciation: string | null
): IWordDefinition => {
  return {
    meanings: parsePartOfSpeeches(nodes).map((nodes) => ({
      definitions: parseDefinitions(nodes).map((node) => ({
        description: getDefinition(node),
      })),
      partOfSpeech: getPartOfSpeech(nodes),
    })),
    phonetic: getPronunciation(nodes, "h4") ?? commonPronunciation,
    word: getWord(nodes),
  };
};

const getWord = (nodes: ChildNode[]): string => {
  const [node] = nodes.map((node) => parseWord(node)).filter(Boolean);

  if (!node) {
    throw new Error("Word not defined");
  }

  return domutils.textContent(node);
};

const getPronunciation = (
  nodes: ChildNode[],
  headerTag: string
): string | null => {
  let node =
    nodes.find(
      (node) =>
        hasTag(node, headerTag) &&
        domutils.textContent(node).includes("Pronunciation")
    ) ?? null;

  if (!node) {
    return null;
  }

  node = cssSelect.selectOne(`span[class~="IPA"]`, parseSiblingTag(node, "ul"));

  if (!node) {
    return null;
  }

  return domutils.textContent(node);
};

const parsePartOfSpeeches = (nodes: ChildNode[]): ChildNode[][] => {
  return segmentNodes(
    nodes.filter((node) => {
      if (!hasTag(node, ["h3", "h4"])) {
        return false;
      }

      let sibling: ChildNode | null = node;

      do {
        sibling = sibling.nextSibling;
      } while (sibling && sibling.type !== ElementType.Tag);

      return parseWord(sibling);
    })
  );
};

const getPartOfSpeech = (nodes: ChildNode[]): string => {
  const [partOfSpeech] = nodes
    .map((node) => cssSelect.selectOne(`span[class="mw-headline"]`, node))
    .filter(Boolean);

  if (!partOfSpeech) {
    throw new Error("Part of speech not defined");
  }

  return domutils.textContent(partOfSpeech).toLowerCase();
};

const parseDefinitions = (nodes: ChildNode[]): ChildNode[] => {
  const node =
    nodes.find((node) => hasTag(node, "p") && parseWord(node)) ?? null;

  if (!node) {
    return [];
  }

  return (
    parseSiblingTag(node, "ol")?.children.filter((node) =>
      hasTag(node, "li")
    ) ?? []
  );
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
    element = element.nextSibling;
  }

  return domutils.textContent(node);
};

const segmentNodes = (nodes: ChildNode[]): ChildNode[][] => {
  return zip(nodes, nodes.slice(1)).map(([from, to]) => {
    const nodes = [];

    while (from && from !== to) {
      nodes.push(from);
      from = from.nextSibling ?? undefined;
    }

    return nodes;
  });
};

const parseSiblingTag = (firstNode: ChildNode, tag: string): Element | null => {
  let node: ChildNode | null = firstNode;

  while (node && !hasTag(node, tag)) {
    node = node.nextSibling;
  }

  return node;
};

const parseWord = (node: ChildNode | null): ChildNode | null => {
  return cssSelect.selectOne(`strong[class~="headword"]`, node);
};

const hasTag = (node: ChildNode, tag: string | string[]): node is Element => {
  const tags = typeof tag === "string" ? [tag] : tag;
  return node.type === ElementType.Tag && tags.includes(node.tagName);
};
