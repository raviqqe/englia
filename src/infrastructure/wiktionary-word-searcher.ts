import { IReadOnlyHttpClient } from "./read-only-http-client";
import * as wiktionary from "./wiktionary";
import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";

const apiUrl = "https://en.wiktionary.org/w/api.php";
// spell-checker: disable-next-line
const notFoundErrorCode = "missingtitle";

interface IWiktionarySuccess {
  parse: { text: string };
}

interface IWiktionaryError {
  error: {
    code: string;
    info: string;
  };
}

export class WiktionaryWordSearcher implements IWordSearcher {
  constructor(private readonly client: IReadOnlyHttpClient) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    word = word.trim();

    if (!word) {
      return null;
    }

    const json = (await this.client.get(
      apiUrl +
        "?" +
        new URLSearchParams({
          action: "parse",
          format: "json",
          // spell-checker: disable-next-line
          formatversion: "2",
          page: word,
        }).toString()
    )) as IWiktionarySuccess | IWiktionaryError;

    if ("error" in json && json.error.code === notFoundErrorCode) {
      return null;
    } else if ("error" in json) {
      throw new Error(json.error.info);
    }

    return wiktionary.parse(json.parse.text);
  }
}
