import { sample } from "lodash";
import words from "@/../data/words.json";

const defaultWord = "infinity";

export class WordSampler {
  public sample(): string {
    return sample(words) ?? defaultWord;
  }
}
