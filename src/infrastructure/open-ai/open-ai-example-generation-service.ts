import { type ExampleGenerationService } from "../example-generation-service.js";
import { type OpenAiChatCompleter } from "./open-ai-chat-completer.js";
import { type ExampleOptions } from "@/application/example-lister.js";
import { normalizeText } from "@/domain.js";

const limit = 3;

export class OpenAiExampleGenerationService
  implements ExampleGenerationService
{
  constructor(private readonly chatCompleter: OpenAiChatCompleter) {}

  public generate(
    word: string,
    options: ExampleOptions
  ): AsyncIterable<string> {
    return this.chatCompleter.complete(this.buildPrompt(word, options));
  }

  private buildPrompt(
    word: string,
    { description, partOfSpeech }: ExampleOptions
  ): string {
    const withDescription = description
      ? ` based on the word's definition of "${description}"`
      : "";
    const asPartOfSpeech = partOfSpeech ? ` as a ${partOfSpeech}` : "";

    return normalizeText(`
      Generate ${limit} sentences of example usage of the word "${word}"${withDescription}${asPartOfSpeech}. 
      Each sentence must start in a new line.
      Each sentence must start immediately in each line and end with proper punctuation.
      You should show only the sentences with no prologue text.
      If you cannot show any sentence, you must output nothing.
    `);
  }
}
