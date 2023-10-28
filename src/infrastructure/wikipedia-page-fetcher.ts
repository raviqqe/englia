import { z } from "valibot";
import { type Cache } from "./cache.js";
import { type JsonHttpClient } from "./http.js";

// spell-checker: disable-next-line
const missingTitleCode = "missingtitle";
const buildUrl = (word: string): string =>
  `https://en.wikipedia.org/w/api.php?action=parse&format=json&formatversion=2&page=${encodeURIComponent(
    word,
  )}`;
const successType = z.object({
  parse: z.object({
    links: z.array(
      z.object({
        exists: z.boolean(),
        ns: z.number(),
        title: z.string(),
      }),
    ),
    title: z.string(),
  }),
});
const errorType = z.object({
  error: z.object({ code: z.string(), info: z.string() }),
});
const resultType = z.union([successType, errorType]);

export interface WikipediaPage {
  title: string;
}

export class WikipediaPageFetcher {
  constructor(
    private readonly httpClient: JsonHttpClient,
    private readonly cache: Cache<{ page: WikipediaPage | null }>,
  ) {}

  public async fetch(word: string): Promise<WikipediaPage | null> {
    return (
      await this.cache.getOrSet(word, async () => ({
        page: await this.fetchWithoutCache(word),
      }))
    ).page;
  }

  private async fetchWithoutCache(word: string): Promise<WikipediaPage | null> {
    const result = resultType.parse(await this.httpClient.get(buildUrl(word)));

    if ("error" in result && result.error.code === missingTitleCode) {
      return null;
    } else if ("error" in result) {
      throw new Error(result.error.info);
    }

    const links = result.parse.links.filter(
      (link) => link.exists && link.ns === 0,
    );

    return {
      title:
        links.length === 1 && links[0] ? links[0].title : result.parse.title,
    };
  }
}
