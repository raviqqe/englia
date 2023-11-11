import { isLowerCase } from "@raviqqe/hidash/string";
import { range } from "@raviqqe/loscore";
import { type TextHttpClient } from "./http/text-http-client.js";
import { parseFrequencyList } from "./wiktionary/parse/frequency-list.js";

const url =
  "https://en.wiktionary.org/wiki/Wiktionary:Frequency_lists/English/Wikipedia_(2016)";
const step = 10000;
const count = 157000;

export class FrequentWordLister {
  constructor(private readonly client: TextHttpClient) {}

  public async list(): Promise<string[]> {
    const words = new Set(parseFrequencyList(await this.client.fetch(url)));

    for (const index of range(step, count, step)) {
      for (const word of parseFrequencyList(
        await this.client.fetch(
          url + `/${index + 1}-${Math.min(index + step, count)}`,
        ),
      )) {
        words.add(word);
      }
    }

    return [...words]
      .filter((word) => isLowerCase(word) && !word.endsWith("-"))
      .sort();
  }
}
