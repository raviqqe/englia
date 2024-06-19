import { type WordDefinition } from "@dictionary/domain";
import { WikipediaPage } from "./wikipedia-page-fetcher.js";

export interface ServerApiClient {
  findWordDefinition(word: string): Promise<WordDefinition | null>;
  findWikipediaPage(word: string): Promise<WikipediaPage | null>;
}
