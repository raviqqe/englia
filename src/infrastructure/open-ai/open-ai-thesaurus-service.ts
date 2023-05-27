import { parse } from "@raviqqe/hidash/csv";
import { filter, map } from "@raviqqe/hidash/promise";
import { type ThesaurusService } from "../thesaurus-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { type Synonym } from "@/domain.js";

const limit = 30;

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public list(word: string): AsyncIterable<Synonym> {
    return filter(
      map(
        parse(this.chatCompleter.complete(this.buildPrompt(word))),
        ([word, similarityString]) => {
          word = (word ?? "").trim();
          const similarity = Number(similarityString);

          if (similarityString?.trim().toLowerCase() === "similarity") {
            // AI is not smart yet. 😭
            return null;
          } else if (!word || !similarity) {
            throw new Error("Invalid synonym format", {
              cause: { similarity: similarityString, word },
            });
          }

          return { similarity, word };
        }
      ),
      (synonym): synonym is Synonym => !!synonym
    );
  }

  private buildPrompt(word: string): string {
    return `
List up synonyms of the word, "${word}" with their similarities. 

Follow the following output format:

- CSV
  - No headers should be included.
	- Maximum number of rows: ${limit}.
- Columns (in this order)
	- Word (text)
	- Similarity (real number, 0 to 1)
- Words must be unique among rows.
- Rows are sorted by their values of similarity in the descending order.
- The input word, "${word}" itself must not be included.
- No prologue text should be included.
`.trim();
  }
}
