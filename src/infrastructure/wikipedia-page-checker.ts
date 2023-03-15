import { IJsonHttpClient } from "./http";
import { z } from "zod";

const buildUrl = (word: string): string =>
  `https://en.wikipedia.org/w/api.php?action=parse&format=json&formatversion=2&page=${encodeURIComponent(
    word
  )}`;
const successType = z.object({ parse: z.object({}) });
const errorType = z.object({ error: z.object({ code: z.string() }) });

export class WikipediaPageChecker {
  constructor(private readonly httpClient: IJsonHttpClient) {}

  public async check(word: string): Promise<boolean> {
    const response = this.httpClient.get(buildUrl(word));

    return this.httpClient.get(buildUrl(word));
  }
}
