import { WordsOfTheDayLister } from "@dictionary/application";
import {
  BucketCache,
  WiktionaryWordsOfTheDayService,
} from "@dictionary/application/infrastructure";
import { CloudflareR2Bucket } from "@dictionary/application/infrastructure/edge";
import { errorReporter } from "./error-reporter.js";
import { textHttpClient } from "./text-http-client.js";

export const wordsOfTheDayLister = new WordsOfTheDayLister(
  new WiktionaryWordsOfTheDayService(textHttpClient),
  new BucketCache(new CloudflareR2Bucket(["words-of-the-day", "v1"])),
  errorReporter,
);
