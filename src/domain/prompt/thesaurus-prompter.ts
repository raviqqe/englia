import { CodeEngine } from "prompt-engine";

export class ThesaurusPrompter {
  private readonly engine: CodeEngine;

  constructor(limit: number) {
    this.engine = new CodeEngine(
      `
        List synonyms of the word with their similarities. 

        # Output format

        - JSON Lines
          - Each line has a type of \`{ similarity: number, word: string }\` in TypeScript.
          - Maximum number of lines: ${limit}
        - Words must be in lower case unless if they are necessary to be capitalized.
          - Examples: good, bad, go, find
          - Exceptions: English, USA
        - Similarity must be a real number in the range from 0 to 1.
        - Rows are sorted by their values of similarity in the descending order.
        - Words must not duplicate among lines.
        - The input word itself must not be included.
        - No prologue text should be included.
        - If you cannot find any synonyms or think the input is wrong, you must output nothing.
      `,
      [
        {
          input: `good`,
          response: `
            {"similarity":0.89,"word":"great"}
            {"similarity":0.81,"word":"excellent"}
            {"similarity":0.76,"word":"fantastic"}
            {"similarity":0.74,"word":"wonderful"}
            {"similarity":0.72,"word":"superb"}
            {"similarity":0.72,"word":"terrific"}
            {"similarity":0.71,"word":"awesome"}
            {"similarity":0.69,"word":"fabulous"}
            {"similarity":0.68,"word":"amazing"}
            {"similarity":0.66,"word":"splendid"}
            {"similarity":0.63,"word":"fine"}
            {"similarity":0.63,"word":"outstanding"}
            {"similarity":0.61,"word":"remarkable"}
            {"similarity":0.6,"word":"nice"}
            {"similarity":0.59,"word":"super"}
            {"similarity":0.57,"word":"delightful"}
            {"similarity":0.54,"word":"positive"}
            {"similarity":0.53,"word":"agreeable"}
            {"similarity":0.52,"word":"satisfactory"}
            {"similarity":0.52,"word":"worthy"}
            {"similarity":0.49,"word":"commendable"}
            {"similarity":0.48,"word":"pleasing"}
            {"similarity":0.47,"word":"first-rate"}
            {"similarity":0.46,"word":"admirable"}
            {"similarity":0.46,"word":"top-notch"}
            {"similarity":0.45,"word":"charming"}
            {"similarity":0.44,"word":"lovely"}
            {"similarity":0.43,"word":"superior"}
            {"similarity":0.42,"word":"acceptable"}
          `,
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
