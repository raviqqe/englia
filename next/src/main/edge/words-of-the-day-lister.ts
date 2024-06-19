import { errorReporter } from "./error-reporter.js";
import { textHttpClient } from "./text-http-client.js";
import { WordsOfTheDayLister } from "@/application/words-of-the-day-lister.js";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@dictionary/application/infrastructure";
import { AwsS3Cache } from "@dictionary/application/infrastructure";
import { WiktionaryWordsOfTheDayService } from "@dictionary/application/infrastructure";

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
