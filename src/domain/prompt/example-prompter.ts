import { ChatEngine } from "prompt-engine";

export class ExamplePrompter {
  private readonly engine: ChatEngine;

  constructor(limit: number) {
    this.engine = new ChatEngine(
      `
Show ${limit} sentences of example usage of a given word according to its part of speech and description if any is given. 
You can also use the word's variants instead of the word itself if any is given.

# Output format

- Each sentence must start in a new line.
- Each sentence must start immediately in each line and end with proper punctuation.
- Each sentence must include the word or one of their variants.
- You should show only the sentences with no prologue text.
- If you cannot show any sentence for any reason, you must output nothing.
`.trim(),
      [
        {
          input: `
Word: apple
`.trim(),
          response: `
I love to eat apples for a healthy snack.
The apple pie my grandmother makes is the best.
The teacher gave each student an apple as a reward.
`.trim(),
        },
        {
          input: `
Word: 
Part of speech:
Description:
`.trim(),
          response: `
I discovered a new restaurant in town that serves amazing sushi.
After years of searching, the archaeologist finally discovered the lost city.
She was surprised to discover that her favorite author was actually her neighbor.
`.trim(),
        },
      ],
      "",
      { modelConfig: { maxTokens: 2048 } }
    );
  }

  public buildPrompt(
    word: string,
    variants: string[],
    {
      partOfSpeech,
      description,
    }: { partOfSpeech?: string; description?: string }
  ): string {
    return this.engine.buildPrompt(
      [
        `Word: ${word}`,
        `${variants.length ? `Variants: ${variants.join(", ")}` : ""}`,
        `${partOfSpeech ? `Part of speech: ${partOfSpeech}` : ""}`,
        `${description ? `Description: ${description}` : ""}}`,
      ].join("\n")
    );
  }
}
