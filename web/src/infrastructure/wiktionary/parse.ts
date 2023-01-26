import { IWordDefinition } from "@/domain";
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
  node = parseUntil(node, null, (node) => hasTag(node, ["h2"]));
  const span = cssSelect.selectOne(`span[id]`, node);
  node = node?.next ?? null;

  if (!isElement(span)) {
    return null;
  }

  const id = domutils.getAttributeValue(span, "id") ?? null;

  if (!id) {
    return null;
  }

  const result = parsePronunciation(node, "h2");
  let defaultPronunciation: string | null = null;

  if (result) {
    defaultPronunciation = result.value;
    node = result.node;
  }

  console.log({ id, defaultPronunciation });

  return { node, value: { id, wordDefinitions: [] } };
};

const parsePronunciation = (
  node: ChildNode | null,
  headerTag: string
): IResult<string> | null => {
  node = parseUntil(
    node,
    headerTag,
    (node: ChildNode) =>
      hasTag(node, ["h2", "h3"]) &&
      domutils.textContent(node).includes("Pronunciation")
  );
  node = parseUntil(node, headerTag, (node: ChildNode) => hasTag(node, ["ul"]));

  if (!node) {
    return null;
  }

  const span = cssSelect.selectOne(`span[class~="IPA"]`, node);

  if (!span) {
    return null;
  }

  return { node: node?.next ?? null, value: domutils.textContent(span) };
};

const parseUntil = (
  node: ChildNode | null,
  stopTag: string | null,
  condition: (node: ChildNode) => boolean
): ChildNode | null => {
  while (node) {
    if (stopTag && hasTag(node, [stopTag])) {
      return null;
    } else if (condition(node)) {
      break;
    }

    node = node.next;
  }

  return node;
};

const hasTag = (node: ChildNode, tags: string[]): boolean =>
  isElement(node) && tags.includes(node.tagName);

const isElement = (node: ChildNode | null): node is Element =>
  node?.type === ElementType.Tag;
