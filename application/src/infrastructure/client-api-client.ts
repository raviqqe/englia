import {
  type SimpleWordDefinition,
  type ThesaurusWord,
} from "@dictionary/domain";
import { type ExampleOptions } from "~/application/example-lister.js";

export interface ClientApiClient {
  findSimpleWordDefinition(word: string): Promise<SimpleWordDefinition | null>;
  listAntonyms(word: string): AsyncIterable<ThesaurusWord>;
  listDescriptions(
    word: string,
    options: { partOfSpeech?: string },
  ): Promise<string[]>;
  listExamples(word: string, options: ExampleOptions): AsyncIterable<string>;
  listPartsOfSpeech(word: string): Promise<string[] | null>;
  listSynonyms(word: string): AsyncIterable<ThesaurusWord>;
  listWordVariants(word: string): Promise<string[]>;
  suggestWords(word: string): Promise<string[]>;
}
