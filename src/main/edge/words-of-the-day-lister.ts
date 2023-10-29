import { errorReporter } from "./error-reporter.js";
import { textHttpClient } from "./text-http-client.js";
import { WordsOfTheDayLister } from "@/application/words-of-the-day-lister.js";
import { JsonCache } from "@/infrastructure/json-cache.js";
import { VercelBlobCache } from "@/infrastructure/vercel/vercel-blob-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import { WiktionaryWordsOfTheDayService } from "@/infrastructure/wiktionary-words-of-the-day-service.js";

export const wordsOfTheDayLister = new WordsOfTheDayLister(
  new WiktionaryWordsOfTheDayService(textHttpClient),
  new JsonCache(new VercelBlobCache(new VercelBlob("words-of-the-day"))),
  errorReporter,
);
