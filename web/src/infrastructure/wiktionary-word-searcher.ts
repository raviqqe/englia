import * as cssSelect from "css-select";
import { ChildNode, Element } from "domhandler";
import * as domutils from "domutils";
import { ElementType, parseDocument } from "htmlparser2";
import { zip } from "lodash";
import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";
import * as wiktionary from "./wiktionary";

const apiUrl = "https://en.wiktionary.org/w/api.php";

interface IWiktionaryData {
  parse: {
    text: { ["*"]: string };
  };
}

export class WiktionaryWordSearcher implements IWordSearcher {
  // TODO Rewrite this as a real parser for robustness.
  // TODO Test this parser with some words (e.g. apple, sound, and read.)
  public async search(word: string): Promise<IWordDefinition[]> {
    word = word.trim();

    if (!word) {
      return [];
    }

    const response = await fetch(
      apiUrl +
        "?" +
        new URLSearchParams({
          action: "parse",
          format: "json",
          page: word,
        }).toString()
    );
    const json = (await response.json()) as IWiktionaryData;
    const node = parseDocument(json.parse.text["*"]).firstChild;

    console.log(wiktionary.parse(json.parse.text["*"]));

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
    return (
      this.segmentNodes(nodes.filter((node) => this.hasTag(node, "h2"))).find(
        (nodes) =>
          nodes.some(
            (node) =>
              this.hasTag(node, "h2") &&
              cssSelect.selectOne(`span[id="English"]`, node)
          )
      ) ?? []
    );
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
      meanings: this.findPartOfSpeeches(nodes).map((nodes) => ({
        definitions: this.findDefinitions(nodes).map((node) => ({
          description: this.getDefinition(node),
        })),
        partOfSpeech: this.getPartOfSpeech(nodes),
      })),
      phonetic: this.getPronunciation(nodes, "h4") ?? commonPronunciation,
      word: this.getWord(nodes),
    };
  }

  private getWord(nodes: ChildNode[]): string {
    const [node] = nodes.map((node) => this.findWord(node)).filter(Boolean);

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
    return this.segmentNodes(
      nodes.filter((node) => {
        if (!this.hasTag(node, ["h3", "h4"])) {
          return false;
        }

        let sibling: ChildNode | null = node;

        do {
          sibling = sibling.nextSibling;
        } while (sibling && sibling.type !== ElementType.Tag);

        return this.findWord(sibling);
      })
    );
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
    const node =
      nodes.find((node) => this.hasTag(node, "p") && this.findWord(node)) ??
      null;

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

  private findWord(node: ChildNode | null): ChildNode | null {
    return cssSelect.selectOne(`strong[class~="headword"]`, node);
  }

  private hasTag(node: ChildNode, tag: string | string[]): node is Element {
    const tags = typeof tag === "string" ? [tag] : tag;
    return node.type === ElementType.Tag && tags.includes(node.tagName);
  }
}
