import { IWordDefinition } from "@/domain";
import * as cssSelect from "css-select";
import { ChildNode, Element } from "domhandler";
import { ElementType, parseDocument } from "htmlparser2";
import { IWordSearcher } from "./word-searcher";
import * as domutils from "domutils";
import { zip } from "lodash";

const apiUrl = "https://en.wiktionary.org/w/api.php";

interface IWikitionaryData {
  parse: {
    text: { ["*"]: string };
  };
}

export class WikitionaryWordSearcher implements IWordSearcher {
  public async search(word: string): Promise<IWordDefinition[]> {
    const response = await fetch(
      apiUrl +
        "?" +
        new URLSearchParams({
          action: "parse",
          format: "json",
          page: word,
        }).toString()
    );
    const json = (await response.json()) as IWikitionaryData;
    const node = parseDocument(json.parse.text["*"]).firstChild;

    if (!node) {
      return [];
    }

    const englishNodes = this.findEnglish(domutils.getChildren(node));
    const commonPronunciation = this.getPronunciation(englishNodes, "h3");

    return this.findEtymologies(englishNodes).map((nodes) =>
      this.findEtymology(nodes, commonPronunciation)
    );
  }

  private findEnglish(nodes: ChildNode[]): ChildNode[] {
    let node = nodes.find(
      (node) =>
        this.hasTag(node, "h2") &&
        domutils.textContent(node).includes("English")
    )?.nextSibling;
    nodes = [];

    while (node && !this.hasTag(node, "h2")) {
      nodes.push(node);
      node = node.nextSibling;
    }

    return nodes;
  }

  private findEtymologies(nodes: ChildNode[]): ChildNode[][] {
    return this.segmentNodes(
      nodes.filter(
        (node) =>
          this.hasTag(node, "h3") &&
          domutils.textContent(node).includes("Etymology")
      )
    );
  }

  private findEtymology(
    nodes: ChildNode[],
    commonPronunciation: string | null
  ): IWordDefinition {
    return {
      word: this.getWord(nodes),
      phonetic: this.getPronunciation(nodes, "h4") ?? commonPronunciation,
      meanings: this.findPartOfSpeeches(nodes).map((nodes) => ({
        partOfSpeech: this.getPartOfSpeech(nodes),
        definitions: this.findDefinitions(nodes).map((node) => ({
          description: this.getDefinition(node),
        })),
      })),
    };
  }

  private getWord(nodes: ChildNode[]): string {
    const [node] = nodes
      .map((node) => cssSelect.selectOne(`strong[class~="headword"]`, node))
      .filter(Boolean);

    if (!node) {
      throw new Error("Word not defined");
    }

    return domutils.textContent(node);
  }

  private getPronunciation(
    nodes: ChildNode[],
    headerTag: string
  ): string | null {
    let node =
      nodes.find(
        (node) =>
          this.hasTag(node, headerTag) &&
          domutils.textContent(node).includes("Pronunciation")
      ) ?? null;

    if (!node) {
      return null;
    }

    node = cssSelect.selectOne(
      `span[class~="IPA"]`,
      this.findSiblingTag(node, "ul")
    );

    if (!node) {
      return null;
    }

    return domutils.textContent(node);
  }

  private findPartOfSpeeches(nodes: ChildNode[]): ChildNode[][] {
    return this.segmentNodes(nodes.filter((node) => this.hasTag(node, "h4")));
  }

  private getPartOfSpeech(nodes: ChildNode[]): string {
    const [partOfSpeech] = nodes
      .map((node) => cssSelect.selectOne(`span[class="mw-headline"]`, node))
      .filter(Boolean);

    if (!partOfSpeech) {
      throw new Error("Part of speech not defined");
    }

    return domutils.textContent(partOfSpeech).toLowerCase();
  }

  private findDefinitions(nodes: ChildNode[]): ChildNode[] {
    let node =
      nodes.find(
        (node) =>
          this.hasTag(node, "p") &&
          cssSelect.selectOne(`strong[class~="headword"]`, node)
      ) ?? null;

    if (!node) {
      return [];
    }

    return (
      this.findSiblingTag(node, "ol")?.children.filter((node) =>
        this.hasTag(node, "li")
      ) ?? []
    );
  }

  private getDefinition(node: ChildNode): string {
    if (node.type !== ElementType.Tag) {
      throw new Error("Invalid definition node type");
    }

    let element =
      node.children.find(
        (node) =>
          node.type === ElementType.Tag && ["ol", "ul"].includes(node.tagName)
      ) ?? null;

    while (element) {
      console.log(element);
      domutils.removeElement(element);
      element = element.nextSibling;
    }

    return domutils.textContent(node);
  }

  private segmentNodes(nodes: ChildNode[]): ChildNode[][] {
    return zip(nodes, nodes.slice(1)).map(([from, to]) => {
      const nodes = [];

      while (from && from !== to) {
        nodes.push(from);
        from = from.nextSibling ?? undefined;
      }

      return nodes;
    });
  }

  private findSiblingTag(firstNode: ChildNode, tag: string): Element | null {
    let node: ChildNode | null = firstNode;

    while (node && !this.hasTag(node, tag)) {
      node = node.nextSibling;
    }

    return node;
  }

  private hasTag(node: ChildNode, tag: string): node is Element {
    return node.type === ElementType.Tag && node.tagName === tag;
  }
}
