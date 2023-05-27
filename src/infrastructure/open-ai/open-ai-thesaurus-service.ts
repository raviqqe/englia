import { parseLines } from "@raviqqe/hidash/json";
import { map } from "@raviqqe/hidash/promise";
import { type ThesaurusService } from "../thesaurus-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { validateSynonym, type Synonym } from "@/domain.js";

const limit = 30;

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    yield* map(
      parseLines(this.chatCompleter.complete(this.buildPrompt(word))),
      validateSynonym
    );
  }

  private buildPrompt(word: string): string {
    return `
List synonyms of the word, "${word}" with their similarities. 

Follow the following output format:

- JSON Lines
	- Each line has a type of \`{ similarity: number, word: string }\` in TypeScript.
	- Maximum number of lines: ${limit}.
- Similarity must be a real number in the range from 0 to 1.
- Rows are sorted by their values of similarity in the descending order.
- Words must not duplicate.
- The input word, "${word}" itself must not be included.
- No prologue text should be included.
`.trim();
  }
}
