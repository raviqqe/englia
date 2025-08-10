import { buildExamplePrompt } from "@dictionary/domain";
import type { ExampleOptions } from "~/application/example-lister.js";
import type { ExampleGenerationService } from "../example-generation-service.js";
import type { OpenAiChatCompleter } from "./open-ai-chat-completer.js";

const limit = 3;

export class OpenAiExampleGenerationService
  implements ExampleGenerationService
{
  private readonly chatCompleter: OpenAiChatCompleter;
  private readonly temperature?: number;

  public constructor(chatCompleter: OpenAiChatCompleter, temperature?: number) {
    this.chatCompleter = chatCompleter;
    this.temperature = temperature;
  }

  public async *generate(
    word: string,
    variants: string[],
    options: ExampleOptions,
  ): AsyncIterable<string> {
    yield* this.chatCompleter.complete(
      buildExamplePrompt(word, variants, { limit, ...options }),
      this.temperature,
    );
  }
}
