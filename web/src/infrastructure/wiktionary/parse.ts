import { IMeaning, IMeaningDefinition, IWordDefinition } from "@/domain";
import { ElementType, parseDocument } from "htmlparser2";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import * as cssSelect from "css-select";

interface ILanguage {
  id: string;
  wordDefinitions: IWordDefinition[];
}

interface IResult<T> {
  node: ChildNode | null;
  value: T;
}

export const parse = (htmlString: string): IWordDefinition[] => {
  let node = parseDocument(htmlString).firstChild;

  if (!isElement(node)) {
    return [];
  }

  const { value } = parseLanguages(node.firstChild);

  return value["English"] ?? [];
};

const parseLanguages = (
  node: ChildNode | null
): IResult<Record<string, IWordDefinition[]>> => {
  const value: Record<string, IWordDefinition[]> = {};

  while (node) {
    const result = parseLanguage(node);

    if (!result) {
      break;
    }

    value[result.value.id] = result.value.wordDefinitions;
    node = result.node;
  }

  return { node, value };
};

const parseLanguage = (node: ChildNode | null): IResult<ILanguage> | null => {
  node = parseUntil(node, (node) => hasTag(node, "h2"));

  if (!node) {
    return null;
  }

  const span = cssSelect.selectOne(`span[id]`, node);
  node = node?.next ?? null;

  if (!isElement(span)) {
    return null;
  }

  const id = domutils.getAttributeValue(span, "id") ?? null;

  if (!id) {
    return null;
  }

  const result = parsePronunciation(node);
  let defaultPronunciation: string | null = null;

  if (result) {
    defaultPronunciation = result.value;
    node = result.node;
  }

  const wordDefinitions = [];

  while (node) {
    const result = parseEtymology(node, defaultPronunciation);

    if (!result) {
      break;
    }

    wordDefinitions.push(result.value);
    node = result.node;
  }

  return { node, value: { id, wordDefinitions } };
};

const parsePronunciation = (node: ChildNode | null): IResult<string> | null => {
  node = parseUntil(
    node,
    (node) =>
      hasTag(node, "h3") &&
      !!cssSelect.selectOne(`span[id="Pronunciation"]`, node),
    isEtymology
  );

  if (!node) {
    return null;
  }

  node = parseUntil(node?.next ?? null, (node) => hasTag(node, "ul"));

  if (!node) {
    return null;
  }

  const span = cssSelect.selectOne(`span[class~="IPA"]`, node);

  if (!span) {
    return null;
  }

  return { node: node?.next ?? null, value: domutils.textContent(span) };
};

const parseEtymology = (
  node: ChildNode | null,
  pronunciation: string | null
): IResult<IWordDefinition> | null => {
  node = parseUntil(node, isEtymology, (node) => hasTag(node, "h2"));

  if (!node) {
    return null;
  }

  node = node?.next ?? null;
  const result = parsePronunciation(node);

  if (result) {
    pronunciation = result.value;
    node = result.node;
  }

  const word = parseWord(node);

  if (!word) {
    return null;
  }

  const meanings = [];

  while (node) {
    const result = parsePartOfSpeech(node);

    if (!result) {
      break;
    }

    meanings.push(result.value);
    node = result.node;
  }

  return {
    node,
    value: { word, phonetic: pronunciation, meanings },
  };
};

const parseWord = (node: ChildNode | null): string | null => {
  node = parseUntil(
    node,
    (node) => hasTag(node, "p"),
    (node) => hasTag(node, "h2")
  );

  if (!node) {
    return null;
  }

  const span = cssSelect.selectOne(`strong[class~="headword"]`, node);

  if (!span) {
    return null;
  }

  return domutils.textContent(span);
};

const parsePartOfSpeech = (
  node: ChildNode | null
): IResult<IMeaning> | null => {
  node = parseUntil(
    node,
    (node) => hasTag(node, "h3"),
    (node) => hasTag(node, "h2")
  );

  if (!node) {
    return null;
  }

  const span = cssSelect.selectOne(`span[class="mw-headline"]`, node);
  node = node?.next ?? null;

  if (!span) {
    return null;
  }

  const partOfSpeech = domutils.textContent(span).toLowerCase();
  const result = parseDefinitions(node);

  return result
    ? {
        node: result.node,
        value: { partOfSpeech, definitions: result.value },
      }
    : null;
};

const parseDefinitions = (
  node: ChildNode | null
): IResult<IMeaningDefinition[]> | null => {
  node = parseUntil(
    node,
    (node) => hasTag(node, "ol"),
    (node) => hasTag(node, "h3")
  );

  if (!isElement(node)) {
    return null;
  }

  const parentNode = node;
  node = node.firstChild;
  const value = [];

  while (node) {
    node = parseUntil(node, (node) => hasTag(node, "li"));

    if (!isElement(node)) {
      break;
    }

    let element =
      node.children.find((node) => hasTag(node, "ol") || hasTag(node, "ul")) ??
      null;

    while (element) {
      domutils.removeElement(element);
      element = element.next;
    }

    value.push({ description: domutils.textContent(node) });
    node = node.next;
  }

  return { node: parentNode, value };
};

const parseUntil = (
  node: ChildNode | null,
  successCondition: (node: ChildNode) => boolean,
  stopCondition?: (node: ChildNode) => boolean
): ChildNode | null => {
  while (node) {
    if (successCondition(node)) {
      break;
    } else if (stopCondition?.(node)) {
      return null;
    }

    node = node.next;
  }

  return node;
};

const isEtymology = (node: ChildNode) =>
  hasTag(node, "h3") &&
  Boolean(cssSelect.selectOne(`span[id~="Etymology"]`, node));

const hasTag = (node: ChildNode, tag: string): boolean =>
  isElement(node) && node.tagName === tag;

const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;
