import { parseLines } from "@raviqqe/hidash/json";
import { map } from "@raviqqe/hidash/promise";
import { type ThesaurusService } from "../thesaurus-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { validateSynonym, type Synonym } from "@/domain.js";

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(
    private readonly chatCompleter: OpenAiChatCompleter,
    private readonly limit: number
  ) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    const words = new Set<string>();
    for await (const synonym of map(
      parseLines(this.chatCompleter.complete(this.buildPrompt(word))),
      validateSynonym
    )) {
      if (words.has(synonym.word)) {
        continue;
      }

      yield synonym;
      words.add(synonym.word);
    }
  }

  private buildPrompt(word: string): string {
    return `
List synonyms of the word, "${word}" with their similarities. 

Follow the following output format:

- JSON Lines
  - Each line has a type of \`{ similarity: number, word: string }\` in TypeScript.
  - Maximum number of lines: ${this.limit}
- Similarity must be a real number in the range from 0 to 1.
- Rows are sorted by their values of similarity in the descending order.
- Words must not duplicate among lines.
- The input word, "${word}" itself must not be included.
- No prologue text should be included.
- If you cannot find any synonyms or think the input is wrong, you must output nothing.

# Example 1

\`\`\`jsonl
{"similarity":0.9, "word":"great"}
{"similarity":0.8, "word":"nice"}
{"similarity":0.7, "word":"happy"}
\`\`\`

# Example 2

\`\`\`jsonl
{"similarity":0.9, "word":"bad"}
{"similarity":0.8, "word":"terrible"}
{"similarity":0.7, "word":"awful"}
\`\`\`

# Example 3

\`\`\`jsonl
\`\`\`
`.trim();
  }
}
