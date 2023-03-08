import words from "@/../data/words.json";
import { sample } from "lodash-unified";

const defaultWord = "infinity";

export class WordSampler {
  public sample(): string {
    return sample(words) ?? defaultWord;
  }
}
