import { IWordDefinition } from "@/domain";
import { ChildNode, Document } from "domhandler";
import { ElementType, parseDocument } from "htmlparser2";
import { IWordSearcher } from "./word-searcher";
import * as domutils from "domutils";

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

    const etymologies = this.findEtymologies(node);

    console.log(etymologies);

    return etymologies.map((etymology) =>
      this.convertEtymologyToDefinition(etymology)
    );
  }

  private findEtymologies(node: ChildNode): ChildNode[] {
    return domutils
      .getChildren(node)
      .filter((node) => domutils.textContent(node).includes("Etymology"));
  }

  private convertEtymologyToDefinition(etymology: ChildNode): IWordDefinition {
    return {} as any;
  }
}
