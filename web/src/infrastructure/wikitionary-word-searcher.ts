import { IWordDefinition } from "@/domain";
import { ChildNode, Document } from "domhandler";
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

    const etymologies = this.findEtymologies(
      this.findEnglish(domutils.getChildren(node))
    );

    console.log(etymologies.map((xs) => xs.length));

    return etymologies.map((nodes) => this.convertEtymologyToDefinition(nodes));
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
    const headers = nodes.filter(
      (node) =>
        this.hasTag(node, "h3") &&
        domutils.textContent(node).includes("Etymology")
    );

    return zip(headers, headers.slice(1)).map(([from, to]) => {
      const nodes = [];

      while (from && from !== to) {
        nodes.push(from);
        from = from.nextSibling ?? undefined;
      }

      return nodes;
    });
  }

  private convertEtymologyToDefinition(nodes: ChildNode[]): IWordDefinition {
    return {
      word: "sound",
      phonetic: "haha",
      meanings: [],
    };
  }

  private hasTag(node: ChildNode, tag: string): boolean {
    return node.type === ElementType.Tag && node.tagName === tag;
  }
}
