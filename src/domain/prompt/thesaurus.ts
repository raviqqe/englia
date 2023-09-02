import { buildPrompt, type Example } from "@raviqqe/prompt-engine";

const buildDescription = (limit: number, antonyms: boolean): string =>
  `
List ${
    antonyms ? "antonyms" : "synonyms"
  } of a given word with their probabilities.

# Output format

- CSV
	- Each line has cells of a probability and word in this order.
	- Maximum number of rows: ${limit}
- Words must be in lower case unless if they are necessary to be capitalized.
	- Examples: good, bad, go, find
	- Exceptions: English, USA
- Probability must be a real number in the range from 0 to 1.
- Rows are sorted by their values of probability in the descending order.
- Words must be unique among rows.
- The input word itself must not be included.
- You must generate only the output but no prologue text.
`.trim();

const synonymExamples: [Example, ...Example[]] = [
  {
    input: "good",
    output: `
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
    output: `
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
];

const antonymExamples: [Example, ...Example[]] = [
  {
    input: "good",
    output: `
1,bad
0.95,evil
0.9,awful
0.85,terrible
0.8,poor
0.75,horrible
0.7,wicked
0.65,unpleasant
0.6,unfavorable
0.55,unfortunate
0.5,unlucky
0.45,unhappy
0.4,unhealthy
0.35,unfit
0.3,unworthy
0.25,unwelcome
0.2,unfriendly
0.15,unhelpful
0.1,unsuccessful
0.05,unprofitable
`.trim(),
  },
  {
    input: "discover",
    output: `
0.92,hide
0.85,lose
0.8,ignore
0.75,overlook
0.7,miss
0.65,conceal
0.6,forget
0.55,cover
0.5,disregard
0.45,oversee
0.4,mask
0.35,obscure
0.3,veil
0.25,shroud
0.2,withhold
0.15,secrete
0.1,dissemble
0.05,blot out
`.trim(),
  },
];

export const buildThesaurusPrompt = (
  input: string,
  limit: number,
  antonyms: boolean,
): string =>
  buildPrompt(
    buildDescription(limit, antonyms),
    antonyms ? antonymExamples : synonymExamples,
    input,
  );
