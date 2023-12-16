import FlexSearch, { Index } from "flexsearch";
import { type WordSuggestionService } from "./word-suggestion-service.js";

export class FlexSearchWordSuggestionService implements WordSuggestionService {
  constructor(private readonly index: Index<string>) {}

  public static async createIndex(
    words: string[],
  ): Promise<Record<string, unknown>> {
    const index = FlexSearch.create<string>();

    for (const [id, word] of words.entries()) {
      index.add(id, word);
    }

    const object: Record<string, unknown> = {};

    await index.export((key, value: unknown) => {
      object[key] = value;
    });

    return object;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async suggest(text: string): Promise<string[]> {
    return this.index.search(text);
  }
}
