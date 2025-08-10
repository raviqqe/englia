import {
  buildSummaryPrompt,
  type SummaryOptions,
  type WordDefinition,
} from "@dictionary/domain";
import type { SummaryGenerationService } from "../summary-generation-service.js";
import type { OpenAiChatCompleter } from "./open-ai-chat-completer.js";

export class OpenAiSummaryGenerationService
  implements SummaryGenerationService
{
  private readonly chatCompleter: OpenAiChatCompleter;
  private readonly temperature?: number;

  public constructor(chatCompleter: OpenAiChatCompleter, temperature?: number) {
    this.chatCompleter = chatCompleter;
    this.temperature = temperature;
  }

  public async *generate(
    word: string,
    definition: WordDefinition,
    options: SummaryOptions = {},
  ): AsyncIterable<string> {
    yield* this.chatCompleter.complete(
      buildSummaryPrompt(word, definition, options),
      this.temperature,
    );
  }
}
