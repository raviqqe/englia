import { buildSummaryPrompt, WordDefinition } from "@dictionary/domain";
import { type SummaryGenerationService } from "../summary-generation-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";

const limit = 3;

export class OpenAiSummaryGenerationService
  implements SummaryGenerationService
{
  constructor(
    private readonly chatCompleter: OpenAiChatCompleter,
    private readonly temperature?: number,
  ) {}

  public async *generate(
    word: string,
    definition: WordDefinition,
    locale: string,
    characterCount: number,
  ): AsyncIterable<string> {
    yield* this.chatCompleter.complete(
      buildSummaryPrompt(word, definition, locale, characterCount),
      this.temperature,
    );
  }
}
