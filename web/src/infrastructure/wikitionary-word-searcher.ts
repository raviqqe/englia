import { IWordDefinition } from "@/domain";
import { parseDocument } from "htmlparser2";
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
    const html = parseDocument(json.parse.text["*"]);

    console.log(html);

    return [];
  }
}
