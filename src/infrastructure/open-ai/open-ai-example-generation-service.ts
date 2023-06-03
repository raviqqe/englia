import { type ExampleGenerationService } from "../example-generation-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { type ExampleOptions } from "@/application/example-lister.js";

const limit = 3;

export class OpenAiExampleGenerationService
  implements ExampleGenerationService
{
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public generate(
    word: string,
    variants: string[],
    options: ExampleOptions
  ): AsyncIterable<string> {
    return this.chatCompleter.complete(
      this.buildPrompt(word, variants, options)
    );
  }
}
