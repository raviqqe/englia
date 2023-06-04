import { ChatEngine } from "prompt-engine";

interface ExampleOptions {
  partOfSpeech?: string;
  description?: string;
}

export class ExamplePrompter {
  private readonly engine: ChatEngine;

  constructor(limit: number) {
    this.engine = new ChatEngine(
      `
Show ${limit} sentences of example usage of a given word according to its part of speech and description. 
You can also use the word's variants instead of the word itself if any is given.
Variants, parts of speech, and descriptions may or may not be provided.

# Output format

- Each sentence must start in a new line.
- Each sentence must start immediately in each line and end with proper punctuation.
- Each sentence must include the word or one of their variants.
- You should show only the sentences with no prologue text.
- You must respect given part of speech and description of the word.
  - You cannot use the word as different parts of speech or with different descriptions.
- You cannot modify the given word or its varaints.
  - For example, you cannot use the word "discovery" if a given word is "discover" and given variants are "discovers" and "discovered".
- If you cannot show any sentence for any reason, you must output nothing.
`.trim(),
      [
        {
          input: this.buildInput("apple", [], {}),
          response: `
I love to eat apples for a healthy snack.
The apple pie my grandmother makes is the best.
The teacher gave each student an apple as a reward.
`.trim(),
        },
        {
          input: this.buildInput("discover", ["discovers", "discovered"], {
            description: "To find something for the first time.",
            partOfSpeech: "verb",
          }),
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

  public build(
    word: string,
    variants: string[],
    options: ExampleOptions
  ): string {
    return (
      this.engine.buildPrompt(this.buildInput(word, variants, options)) + "BOT:"
    );
  }

  private buildInput(
    word: string,
    variants: string[],
    { partOfSpeech, description }: ExampleOptions
  ): string {
    return [
      `Word: ${word}`,
      variants.length ? `Variants: ${variants.join(", ")}` : null,
      partOfSpeech ? `Part of speech: ${partOfSpeech}` : null,
      description ? `Description: ${description}` : null,
    ]
      .filter(Boolean)
      .join("; ");
  }
}
