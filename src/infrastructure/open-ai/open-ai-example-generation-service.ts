import { type ExampleGenerationService } from "../example-generation-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { type ExampleOptions } from "@/application/example-lister.js";
import { buildExamplePrompt } from "@/domain.js";

const limit = 3;

export class OpenAiExampleGenerationService
  implements ExampleGenerationService
{
  constructor(
    private readonly chatCompleter: OpenAiChatCompleter,
    private readonly temperature?: number,
  ) {}

  public generate(
    word: string,
    variants: string[],
    options: ExampleOptions,
  ): AsyncIterable<string> {
    return this.chatCompleter.complete(
      buildExamplePrompt(word, variants, { limit, ...options }),
      this.temperature,
    );
  }
}
