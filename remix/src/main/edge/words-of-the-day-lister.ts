import { WordsOfTheDayLister } from "@dictionary/application";
import {
  AwsS3Bucket,
  AwsS3Cache,
  WiktionaryWordsOfTheDayService,
} from "@dictionary/application/infrastructure";
import * as environment from "~/environment/edge.js";
import { errorReporter } from "./error-reporter.js";
import { textHttpClient } from "./text-http-client.js";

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
