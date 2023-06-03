import { parseLines } from "@raviqqe/hidash/json";
import { map } from "@raviqqe/hidash/promise";
import { type ThesaurusService } from "../thesaurus-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { validateSynonym, type Synonym, ThesaurusPrompter } from "@/domain.js";

export class OpenAiThesaurusService implements ThesaurusService {
  private readonly prompter: ThesaurusPrompter;

  constructor(
    private readonly chatCompleter: OpenAiChatCompleter,
    limit: number
  ) {
    this.prompter = new ThesaurusPrompter(limit);
  }

  public async *list(word: string): AsyncIterable<Synonym> {
    const words = new Set([word]);

    for await (const synonym of map(
      parseLines(this.chatCompleter.complete(this.prompter.buildPrompt(word))),
      validateSynonym
    )) {
      if (words.has(synonym.word)) {
        continue;
      }

      yield synonym;
      words.add(synonym.word);
    }
  }
}
