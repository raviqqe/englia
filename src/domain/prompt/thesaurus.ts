import { CodeEngine } from "prompt-engine";

const engine = new CodeEngine(
  `

	`,
  [
    {
      input: `good`,
      response: `

			`,
    },
  ],
  "",
  {}
);

export const getThesaurusPrompt = (word: string) => engine.buildPrompt(word);
