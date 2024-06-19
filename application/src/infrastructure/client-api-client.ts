import {
  type ThesaurusWord,
  type SimpleWordDefinition,
} from "@dictionary/domain";
import { type ExampleOptions } from "@/application/example-lister.js";

export interface ClientApiClient {
  findSimpleWordDefinition(word: string): Promise<SimpleWordDefinition | null>;
  suggestWords(word: string): Promise<string[]>;
  listPartsOfSpeech(word: string): Promise<string[] | null>;
  listDescriptions(
    word: string,
    options: { partOfSpeech?: string },
  ): Promise<string[]>;
  listWordVariants(word: string): Promise<string[]>;
  listSynonyms(word: string): AsyncIterable<ThesaurusWord>;
  listAntonyms(word: string): AsyncIterable<ThesaurusWord>;
  listExamples(word: string, options: ExampleOptions): AsyncIterable<string>;
  isPurchaseTokenUsed(token: string): Promise<boolean>;
  verifySubscription(token: string): Promise<boolean>;
  acknowledgeSubscription(token: string): Promise<void>;
  updateSubscriptionStatus(): Promise<void>;
}
