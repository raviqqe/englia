import { parse } from "@raviqqe/hidash/csv.js";
import { filter, map } from "@raviqqe/hidash/promise.js";
import { type ThesaurusService } from "../thesaurus-service";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer";
import { type Synonym, normalizeText } from "@/domain";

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
    return normalizeText(`
      List up synonyms of the word, "${word}" with their similarities represented as a real number from 0 to 1. 
      You must generate the output in the CSV format.
      You must include both and only columns of a word and its similarity in this order in each line in the output.
      You must not include any header row in the output.
      You can include up to ${limit} synonyms in the output.
      You must sort the rows by their values of similarity in the descending order.
      You must not include the word, "${word}" itself in the synonyms.
      You must not include the same synonyms twice in the output.
      You must show only the results but no prologue text.
    `);
  }
}
