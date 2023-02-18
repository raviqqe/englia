import { z } from "zod";
import { IJsonHttpClient } from "./http";
import * as wiktionary from "./wiktionary";
import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";

const apiUrl = "https://en.wiktionary.org/w/api.php";
// spell-checker: disable-next-line
const notFoundErrorCode = "missingtitle";

const responseType = z.union([
  z.object({
    parse: z.object({
      text: z.string(),
    }),
  }),
  z.object({
    error: z.object({
      code: z.string(),
      info: z.string(),
    }),
  }),
]);

export class WiktionaryWordSearcher implements IWordSearcher {
  constructor(private readonly client: IJsonHttpClient) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    word = word.trim();

    if (!word) {
      return null;
    }

    const json = responseType.parse(
      await this.client.get(
        apiUrl +
          "?" +
          new URLSearchParams({
            action: "parse",
            format: "json",
            // spell-checker: disable-next-line
            formatversion: "2",
            page: word,
          }).toString()
      )
    );

    if ("error" in json && json.error.code === notFoundErrorCode) {
      return null;
    } else if ("error" in json) {
      throw new Error(json.error.info);
    }

    return wiktionary.parse(json.parse.text);
  }
}
