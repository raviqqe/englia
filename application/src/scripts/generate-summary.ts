import configuration from "@dictionary/application/configuration";
import { DefaultJsonHttpClient, FetchHttpClient } from "@dictionary/http";
import { WiktionaryPageFetcher } from "@dictionary/wiktionary/infrastructure";
import { OpenAI } from "openai";
import { minLength, optional, parse, pipe, string, tuple } from "valibot";
import { SummaryFinder } from "~/application/summary-finder.js";
import {
  OpenAiChatCompleter,
  OpenAiSummaryGenerationService,
  WiktionaryDictionaryService,
} from "../infrastructure.js";

const minimumCharacterCount = 128;

const apiKey = parse(string(), process.env.OPENAI_API_KEY);
const [, , word, locale] = parse(
  tuple([
    string(),
    string(),
    pipe(string(), minLength(1)),
    optional(pipe(string(), minLength(1))),
  ]),
  process.argv,
);

const summaryFinder = new SummaryFinder(
  new OpenAiSummaryGenerationService(
    new OpenAiChatCompleter(
      new OpenAI({ apiKey }),
      configuration.ai.model,
      configuration.ai.temperature,
    ),
  ),
  new WiktionaryDictionaryService(
    new WiktionaryPageFetcher(new DefaultJsonHttpClient(new FetchHttpClient())),
  ),
);

for await (const delta of summaryFinder.find(word, {
  locale,
  minimumCharacterCount,
})) {
  process.stdout.write(delta);
}

process.stdout.write("\n");
