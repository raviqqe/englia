import { isLowerCase } from "@raviqqe/hidash/string";
import { range } from "lodash";
import { parseFrequencyList } from "./wiktionary/parse/frequency-list.js";
import { HttpClient } from "./http/http-client.js";

const url =
  "https://en.wiktionary.org/wiki/Wiktionary:Frequency_lists/English/Wikipedia_(2016)";
const step = 10000;
const count = 157000;

export class FrequentWordLister {
  constructor(private readonly client: HttpClient) {}

  public async list(): Promise<string[]> {
    const words = new Set(
      parseFrequencyList(await (await this.client.get(url)).text()),
    );

    for (const index of range(step, count, step)) {
      for (const word of parseFrequencyList(
        await (
          await this.client.get(
            url + `/${index + 1}-${Math.min(index + step, count)}`,
          )
        ).text(),
      )) {
        words.add(word);
      }
    }

    return [...words]
      .filter((word) => isLowerCase(word) && !word.endsWith("-"))
      .sort();
  }
}
