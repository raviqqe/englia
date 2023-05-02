import { type OpenAiChatCompleter } from "./open-ai-chat-completer";
import { type ThesaurusService } from "../thesaurus-service";
import { Synonym, normalizeText } from "@/domain";
import { z } from "zod";

const limit = 30;
const synonymSchema = z.object({ similarity: z.number(), word: z.string() });

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    let line = "";

    for await (const delta of this.chatCompleter.complete(
      this.buildPrompt(word)
    )) {
      const [former, latter] = delta.split("\n");

      if (typeof latter === "string") {
        yield synonymSchema.parse(line + former);
        line = latter;
      } else {
        line += former ?? "";
      }
    }

    line = normalizeText(line);

    if (line) {
      yield synonymSchema.parse(line);
    }
  }

  private buildPrompt(word: string): string {
    return normalizeText(`
			List up synonyms of the word, "${word}" with their similarities represented by a real number from 0 to 1. 
			Output must be in the JSON lines format.
			Each element in the output must have a type of \`{ word: string, similarity: number }\` in TypeScript.
			You can include up to ${limit} synonyms in the output.
			The elements in the output must be sorted by the values of similarity.
			You must show only the results but no prologue text.
    `);
  }
}
