import { z } from "zod";
import { type Cache } from "./cache";
import { type IJsonHttpClient } from "./http";

// spell-checker: disable-next-line
const missingTitleCode = "missingtitle";
const buildUrl = (word: string): string =>
  `https://en.wikipedia.org/w/api.php?action=parse&format=json&formatversion=2&page=${encodeURIComponent(
    word
  )}`;
const successType = z.object({
  parse: z.object({
    links: z.array(
      z.object({
        exists: z.boolean(),
        ns: z.number(),
        title: z.string(),
      })
    ),
    title: z.string(),
  }),
});
const errorType = z.object({
  error: z.object({ code: z.string(), info: z.string() }),
});
const resultType = z.union([successType, errorType]);

export interface IWikipediaPage {
  title: string;
}

export class WikipediaPageFetcher {
  constructor(
    private readonly httpClient: IJsonHttpClient,
    private readonly cache: Cache<IWikipediaPage | null>
  ) {}

  public async fetch(word: string): Promise<IWikipediaPage | null> {
    return this.cache.getOrSet(word, () => this.fetchWithoutCache(word));
  }

  private async fetchWithoutCache(
    word: string
  ): Promise<IWikipediaPage | null> {
    const result = resultType.parse(await this.httpClient.get(buildUrl(word)));

    if ("error" in result && result.error.code === missingTitleCode) {
      return null;
    } else if ("error" in result) {
      throw new Error(result.error.info);
    }

    const links = result.parse.links.filter(
      (link) => link.exists && link.ns === 0
    );

    return {
      title:
        links.length === 1 && links[0] ? links[0].title : result.parse.title,
    };
  }
}
