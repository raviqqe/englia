import { range } from "lodash-unified";
import { type TextHttpClient } from "./http.js";
import { parseFrequencyList } from "./wiktionary/parse/frequency-list.js";
import { isLowerCase } from "@raviqqe/hidash/string";

const url =
  "https://en.wiktionary.org/wiki/Wiktionary:Frequency_lists/English/Wikipedia_(2016)";
const step = 10000;
const count = 157000;

export class FrequentWordFetcher {
  constructor(private readonly client: TextHttpClient) {}

  public async fetch(): Promise<string[]> {
    const words = new Set(parseFrequencyList(await this.client.get(url)));

    for (const index of range(step, count, step)) {
      for (const word of parseFrequencyList(
        await this.client.get(
          url + `/${index + 1}-${Math.min(index + step, count)}`
        )
      )) {
        words.add(word);
      }
    }

    return [...words]
      .filter((word) => isLowerCase(word) && !/-$/.test(word))
      .sort();
  }
}
