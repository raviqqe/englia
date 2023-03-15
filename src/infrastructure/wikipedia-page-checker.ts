import { IJsonHttpClient } from "./http";
import { z } from "zod";

const buildUrl = (word: string): string =>
  `https://en.wikipedia.org/w/api.php?action=parse&format=json&formatversion=2&page=${encodeURIComponent(
    word
  )}`;
const successType = z.object({ parse: z.object({}) });
const errorType = z.object({
  error: z.object({ code: z.string(), info: z.string() }),
});
const resultType = z.union([successType, errorType]);

export class WikipediaPageChecker {
  constructor(private readonly httpClient: IJsonHttpClient) {}

  public async check(word: string): Promise<boolean> {
    const result = resultType.parse(await this.httpClient.get(buildUrl(word)));

    if ("error" in result && result.error.code === "missingtitle") {
      return false;
    } else if ("error" in result) {
      throw new Error(result.error.info);
    }

    return true;
  }
}
