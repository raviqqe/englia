import { map } from "@raviqqe/hidash/promise.js";
import { type ThesaurusService } from "../thesaurus-service";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer";
import { type Synonym, normalizeText, parseLines } from "@/domain";

const limit = 30;

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public list(word: string): AsyncIterable<Synonym> {
    return map(
      parseLines(this.chatCompleter.complete(this.buildPrompt(word))),
      (line) => {
        console.log(line);
        const [word, similarityString] = line.split(",");
        const similarity = Number(similarityString);

        if (!word || !similarity) {
          throw new Error("Invalid synonym format");
        }

        return { word, similarity };
      }
    );
  }

  private buildPrompt(word: string): string {
    return normalizeText(`
      List up synonyms of the word, "${word}" with their similarities represented by a real number from 0 to 1. 
      Output must be in the CSV format.
      Each line in the output must have a word and its similarity in this order.
      You can include up to ${limit} synonyms in the output.
      The elements in the output must be sorted by the values of similarity in the descending order.
      You must not include the word, "${word}" itself in the list of synonyms.
      You must show only the results but no prologue text.
    `);
  }
}
