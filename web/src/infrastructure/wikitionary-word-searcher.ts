import { IWordDefinition } from "@/domain";
import { JSDOM } from "jsdom";
import { IWordSearcher } from "./word-searcher";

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
    const html = new JSDOM(json.parse.text["*"]);

    console.log(this.findEtymologies(html.window.document));

    return [];
  }

  private findEtymologies(document: Document): ChildNode[] {
    return [...document.children];
  }
}
