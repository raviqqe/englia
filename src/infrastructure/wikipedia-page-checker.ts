import { z } from "zod";
import { type ICache } from "./cache";
import { type IJsonHttpClient } from "./http";

// spell-checker: disable-next-line
const missingTitleCode = "missingtitle";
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
  constructor(
    private readonly httpClient: IJsonHttpClient,
    private readonly cache: ICache<{ ok: boolean }>
  ) {}

  public async check(word: string): Promise<boolean> {
    const value = await this.cache.get(word);

    if (value !== null) {
      return value.ok;
    }

    const ok = await this.checkWithoutCache(word);

    await this.cache.set(word, { ok });

    return ok;
  }

  private async checkWithoutCache(word: string): Promise<boolean> {
    const result = resultType.parse(await this.httpClient.get(buildUrl(word)));

    if ("error" in result && result.error.code === missingTitleCode) {
      return false;
    } else if ("error" in result) {
      throw new Error(result.error.info);
    }

    return true;
  }
}
