import type { JsonHttpClient } from "@dictionary/http";
import { array, boolean, number, object, parse, string, union } from "valibot";
import type { Cache } from "./cache.js";

// spell-checker: disable-next-line
const missingTitleCode = "missingtitle";
const buildUrl = (word: string): string =>
  `https://en.wikipedia.org/w/api.php?action=parse&format=json&formatversion=2&page=${encodeURIComponent(
    word,
  )}`;
const successType = object({
  parse: object({
    links: array(
      object({
        exists: boolean(),
        ns: number(),
        title: string(),
      }),
    ),
    title: string(),
  }),
});
const errorType = object({
  error: object({ code: string(), info: string() }),
});
const resultType = union([successType, errorType]);

export interface WikipediaPage {
  title: string;
}

export class WikipediaPageFetcher {
  private readonly httpClient: JsonHttpClient;
  private readonly cache: Cache<WikipediaPage | null>;

  public constructor(
    httpClient: JsonHttpClient,
    cache: Cache<WikipediaPage | null>,
  ) {
    this.httpClient = httpClient;
    this.cache = cache;
  }

  public async fetch(word: string): Promise<WikipediaPage | null> {
    return this.cache.getOrSet(word, () => this.fetchWithoutCache(word));
  }

  private async fetchWithoutCache(word: string): Promise<WikipediaPage | null> {
    const result = parse(
      resultType,
      await this.httpClient.fetch(buildUrl(word)),
    );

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
