import { WordsOfTheDayLister } from "@dictionary/application/application";
import {
  AwsS3Bucket,
  AwsS3Cache,
  WiktionaryWordsOfTheDayService,
} from "@dictionary/application/infrastructure";
import { errorReporter } from "./error-reporter.js";
import { textHttpClient } from "./text-http-client.js";
import * as environment from "~/environment.js";

export const wordsOfTheDayLister = new WordsOfTheDayLister(
  new WiktionaryWordsOfTheDayService(textHttpClient),
  new AwsS3Cache(
    new AwsS3Bucket({
      ...environment.cloudflare.r2,
      namespace: ["words-of-the-day", "v1"],
    }),
  ),
  errorReporter,
);
