import { ChatEngine } from "prompt-engine";

export class ExamplePrompter {
  private readonly engine: ChatEngine;

  constructor(limit: number) {
    this.engine = new ChatEngine(
      `
Show ${limit} sentences of example usage of a given word. 

# Output format

- Each sentence must start in a new line.
- Each sentence must start immediately in each line and end with proper punctuation.
- Each sentence must include the word or one of their variants.
- You should show only the sentences with no prologue text.
- If you cannot show any sentence for any reason, you must output nothing.
`.trim(),
      [
        {
          input: "good",
          response: `
0.89,great
0.81,excellent
0.76,fantastic
0.74,wonderful
0.72,superb
0.72,terrific
0.71,awesome
0.69,fabulous
0.68,amazing
0.66,splendid
0.63,fine
0.63,outstanding
0.61,remarkable
0.6,nice
0.59,super
0.57,delightful
0.54,positive
0.53,agreeable
0.52,satisfactory
0.52,worthy
0.49,commendable
0.48,pleasing
0.47,first-rate
0.46,admirable
0.46,top-notch
0.45,charming
0.44,lovely
0.43,superior
0.42,acceptable
          `.trim(),
        },
        {
          input: "small",
          response: `
0.87,miniature
0.85,tiny
0.78,little
0.75,petite
0.73,diminutive
0.72,minute
0.71,wee
0.68,compact
0.66,undersized
0.65,dinky
0.64,mini
0.63,midget
0.6,pint-sized
0.59,pocket-sized
0.58,bantam
0.57,fun-size
0.54,toy
0.53,shrimpy
0.5,fun-sized
0.44,minuscular
0.43,slender
0.41,microscopic
0.4,snug
0.39,peewee
0.36,narrow
0.34,short
          `.trim(),
        },
      ],
      "",
      { modelConfig: { maxTokens: 2048 } }
    );
  }

  public buildPrompt(word: string): string {
    return this.engine.buildPrompt(word);
  }
}
