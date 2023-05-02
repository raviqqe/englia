import { type ThesaurusService } from "./thesaurus-service";
import { normalizeText } from "@/domain";
import { OpenAiChatCompleter } from "./open-ai/open-ai-chat-completer";

const limit = 30;

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public generate(word: string): AsyncIterable<string> {
    return this.chatCompleter.complete(this.buildPrompt(word));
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
