import { z } from "zod";
import { type ThesaurusService } from "../thesaurus-service";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer";
import { type Synonym, normalizeText } from "@/domain";

const limit = 30;
const synonymSchema = z.object({ similarity: z.number(), word: z.string() });

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    let line = "";

    for await (const delta of this.chatCompleter.complete(
      this.buildPrompt(word)
    )) {
      const [former = "", latter] = delta.split("\n");

      if (typeof latter === "string") {
        yield this.parseJsonLine(line + former);
        line = latter;
      } else {
        line += former;
      }
    }

    line = normalizeText(line);

    if (line) {
      yield this.parseJsonLine(line);
    }
  }

  private parseJsonLine(line: string): Synonym {
    return synonymSchema.parse(JSON.parse(line));
  }

  private buildPrompt(word: string): string {
    return normalizeText(`
      List up synonyms of the word, "${word}" with their similarities represented by a real number from 0 to 1. 
      Output must be in the JSON lines format.
      Each element in the output must have a type of \`{ word: string, similarity: number }\` in TypeScript.
      You can include up to ${limit} synonyms in the output.
      The elements in the output must be sorted by the values of similarity in the descending order.
      You must show only the results but no prologue text.
    `);
  }
}
