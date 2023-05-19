import { map } from "@raviqqe/hidash/promise.js";
import { type ThesaurusService } from "../thesaurus-service";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer";
import { type Synonym, normalizeText } from "@/domain";
import { parseLines } from "@raviqqe/hidash/string.js";

const limit = 30;

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public list(word: string): AsyncIterable<Synonym> {
    return map(
      parseLines(this.chatCompleter.complete(this.buildPrompt(word))),
      (line) => {
        const [word, similarityString] = line.split(",");
        const similarity = Number(similarityString);

        if (!word || !similarity) {
          throw new Error("Invalid synonym format", { cause: { line } });
        }

        return { similarity, word };
      }
    );
  }

  private buildPrompt(word: string): string {
    return normalizeText(`
      List up synonyms of the word, "${word}" with their similarities represented as a real number from 0 to 1. 
      You must generate the output in the CSV format.
      You must include both and only a word and its similarity in this order in each line in the output.
      You must not include any header row in the output.
      You can include up to ${limit} synonyms in the output.
      You must sort the rows by their values of similarity in the descending order.
      You must not include the word, "${word}" itself in the list of synonyms.
      You must show only the results but no prologue text.
    `);
  }
}
