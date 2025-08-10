import { buildThesaurusPrompt, type ThesaurusWord } from "@dictionary/domain";
import { parse as parseCsv } from "@raviqqe/hidash/csv";
import { map } from "@raviqqe/loscore/async";
import { minLength, parse, pipe, string, tuple } from "valibot";
import type { ThesaurusService } from "../thesaurus-service.js";
import type { OpenAiChatCompleter } from "./open-ai-chat-completer.js";

const rowType = tuple([
  pipe(string(), minLength(1)),
  pipe(string(), minLength(1)),
]);

export class OpenAiThesaurusService implements ThesaurusService {
  private readonly chatCompleter: OpenAiChatCompleter;
  private readonly limit: number;
  private readonly antonyms: boolean;

  public constructor(
    chatCompleter: OpenAiChatCompleter,
    limit: number,
    antonyms: boolean,
  ) {
    this.chatCompleter = chatCompleter;
    this.limit = limit;
    this.antonyms = antonyms;
  }

  public async *list(input: string): AsyncIterable<ThesaurusWord> {
    const words = new Set([input]);

    for await (const [probability, word] of map(
      parseCsv(
        this.chatCompleter.complete(
          buildThesaurusPrompt(input, this.limit, this.antonyms),
        ),
      ),
      (row) => parse(rowType, row),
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
