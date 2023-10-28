import { parse } from "@raviqqe/hidash/csv";
import { map } from "@raviqqe/hidash/promise";
import { z } from "valibot";
import { type ThesaurusService } from "../thesaurus-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { buildThesaurusPrompt, type ThesaurusWord } from "@/domain.js";

const rowType = z.tuple([z.string().min(1), z.string().min(1)]);

export class OpenAiThesaurusService implements ThesaurusService {
  constructor(
    private readonly chatCompleter: OpenAiChatCompleter,
    private readonly limit: number,
    private readonly antonyms: boolean,
  ) {}

  public async *list(input: string): AsyncIterable<ThesaurusWord> {
    const words = new Set([input]);

    for await (const [probability, word] of map(
      parse(
        this.chatCompleter.complete(
          buildThesaurusPrompt(input, this.limit, this.antonyms),
        ),
      ),
      (row) => rowType.parse(row),
    )) {
      if (words.has(word)) {
        continue;
      }

      const synonym = { probability: Number(probability), word };

      yield synonym;
      words.add(synonym.word);
    }
  }
}
