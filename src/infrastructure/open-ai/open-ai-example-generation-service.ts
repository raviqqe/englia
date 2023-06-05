import { type ExampleGenerationService } from "../example-generation-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { type ExampleOptions } from "@/application/example-lister.js";
import { ExamplePrompter } from "@/domain.js";

const limit = 3;

export class OpenAiExampleGenerationService
  implements ExampleGenerationService
{
  private readonly prompter: ExamplePrompter;

  constructor(
    private readonly chatCompleter: OpenAiChatCompleter,
    private readonly temperature?: number
  ) {
    this.prompter = new ExamplePrompter(limit);
  }

  public generate(
    word: string,
    variants: string[],
    options: ExampleOptions
  ): AsyncIterable<string> {
    return this.chatCompleter.complete(
      this.prompter.build(word, variants, options),
      this.temperature
    );
  }
}
