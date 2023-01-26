import { IWordDefinition } from "@/domain";
import { IWordSearcher } from "./word-searcher";
import { JSDOM } from "jsdom";

const apiUrl = "https://en.wiktionary.org/w/api.php";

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
    console.log(
      apiUrl +
        "?" +
        new URLSearchParams({ action: "parse", page: word }).toString()
    );
    const json = await response.json();
    const html = new JSDOM(json.parse.text);

    console.log(html);

    return [];
  }
}
