import { AwsS3Cache } from "@/infrastructure/aws/aws-s3-cache.js";
import { errorReporter } from "./error-reporter.js";
import { textHttpClient } from "./text-http-client.js";
import { WordsOfTheDayLister } from "@/application/words-of-the-day-lister.js";
import { WiktionaryWordsOfTheDayService } from "@/infrastructure/wiktionary-words-of-the-day-service.js";
import * as environment from "@/environment.js";

export const wordsOfTheDayLister = new WordsOfTheDayLister(
  new WiktionaryWordsOfTheDayService(textHttpClient),
  new AwsS3Cache(
    environment.cloudflare.r2.endpoint,
    environment.cloudflare.r2.bucket,
    ["words-of-the-day", "v1"],
    environment.cloudflare.r2.accessKeyId,
    environment.cloudflare.r2.secretAccessKey,
  ),
  errorReporter,
);
