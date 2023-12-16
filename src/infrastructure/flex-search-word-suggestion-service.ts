import FlexSearch, { Index } from "flexsearch";
import { type WordSuggestionService } from "./word-suggestion-service.js";

export class FlexSearchWordSuggestionService implements WordSuggestionService {
  private readonly index: Index<string>;

  constructor(serializedIndex: Record<string, unknown>) {
    this.index = FlexSearch.create();

    for (const [key, value] of Object.entries(serializedIndex)) {
      (this.index.import as (key: string, value: unknown) => void)(key, value);
    }
  }

  public static async createIndex(
    words: string[],
  ): Promise<Record<string, unknown>> {
    const index = FlexSearch.create<string>();

    for (const [id, word] of words.entries()) {
      index.add(id, word);
    }

    const serializedIndex: Record<string, unknown> = {};

    await index.export((key, value: unknown) => {
      serializedIndex[key] = value;
    });

    return serializedIndex;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async suggest(text: string): Promise<string[]> {
    return this.index.search(text);
  }
}
