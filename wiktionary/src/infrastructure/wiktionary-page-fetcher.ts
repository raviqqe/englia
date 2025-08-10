import type { JsonHttpClient } from "@dictionary/http";
import { object, parse, string, union } from "valibot";

const apiUrl = "https://en.wiktionary.org/w/api.php";
// spell-checker: disable-next-line
const notFoundErrorCode = "missingtitle";

const responseType = union([
  object({
    parse: object({
      text: string(),
    }),
  }),
  object({
    error: object({
      code: string(),
      info: string(),
    }),
  }),
]);

export class WiktionaryPageFetcher {
  private readonly client: JsonHttpClient;

  public constructor(client: JsonHttpClient) {
    this.client = client;
  }

  public async fetch(word: string): Promise<string | null> {
    word = word.trim();

    if (!word) {
      return null;
    }

    const json = parse(
      responseType,
      await this.client.fetch(
        apiUrl +
          "?" +
          new URLSearchParams({
            action: "parse",
            format: "json",
            // spell-checker: disable-next-line
            formatversion: "2",
            page: word,
          }).toString(),
      ),
    );

    if ("error" in json && json.error.code === notFoundErrorCode) {
      return null;
    } else if ("error" in json) {
      throw new Error(json.error.info);
    }

    return json.parse.text;
  }
}
