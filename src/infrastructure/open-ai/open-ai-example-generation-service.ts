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

  private buildPrompt(
    word: string,
    variants: string[],
    { description, partOfSpeech }: ExampleOptions
  ): string {
    const withDescription = description
      ? ` based on the word's definition of "${description}"`
      : "";
    const asPartOfSpeech = partOfSpeech ? ` as a ${partOfSpeech}` : "";

    return `
Generate ${limit} sentences of example usage of the word "${word}"${withDescription}${asPartOfSpeech}. 

# Output format

- Each sentence must start in a new line.
- Each sentence must start immediately in each line and end with proper punctuation.
- Each sentence must include the word, "${word}" or one of their variants.
  - Variants: ${variants.map((variant) => `"${variant}"`).join(", ")}
- You should show only the sentences with no prologue text.
- If you cannot generate any sentence for any reason, you must output nothing.

## Example 1

I love to eat apples for a healthy snack.
The apple pie my grandmother makes is the best.
The teacher gave each student an apple as a reward.

## Example 2

I discovered a new restaurant in town that serves amazing sushi.
After years of searching, the archaeologist finally discovered the lost city.
She was surprised to discover that her favorite author was actually her neighbor.

## Example 3

`.trimStart();
  }
}
