import { parse } from "@raviqqe/hidash/csv";
import { map } from "@raviqqe/hidash/promise";
import { z } from "zod";
import { type ThesaurusService } from "../thesaurus-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { type Synonym, ThesaurusPrompter } from "@/domain.js";

const rowType = z.tuple([z.string().min(1), z.string().min(1)]);

export class OpenAiThesaurusService implements ThesaurusService {
  private readonly prompter: ThesaurusPrompter;

  constructor(
    private readonly chatCompleter: OpenAiChatCompleter,
    limit: number
  ) {
    this.prompter = new ThesaurusPrompter(limit);
  }

  public async *list(input: string): AsyncIterable<Synonym> {
    const words = new Set([input]);

    for await (const [similarity, word] of map(
      parse(this.chatCompleter.complete(this.prompter.buildPrompt(input))),
      (row) => rowType.parse(row)
    )) {
      if (words.has(word)) {
        continue;
      }

      const synonym = { similarity: Number(similarity), word };

      yield synonym;
      words.add(synonym.word);
    }
  }
}
