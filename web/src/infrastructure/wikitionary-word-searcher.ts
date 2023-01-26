import { IWordDefinition } from "@/domain";
import { IWordSearcher } from "./word-searcher";

const apiUrl = "https://en.wiktionary.org/w/api.php";

export class WikitionaryWordSearcher implements IWordSearcher {
  public async search(word: string): Promise<IWordDefinition[]> {
    const response = await fetch(
      apiUrl +
        "?" +
        new URLSearchParams({ action: "parse", page: word }).toString()
    );
    const json = await response.json();
    const html = new DOMParser().parseFromString(json.parse.text, "text/html");

    console.log(html);

    return [];
  }
}
