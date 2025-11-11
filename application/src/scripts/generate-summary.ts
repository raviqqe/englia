import { argv, env, stdout } from "node:process";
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

const apiKey = parse(string(), env.OPENAI_API_KEY);
const [, , word, locale] = parse(
  tuple([
    string(),
    string(),
    pipe(string(), minLength(1)),
    optional(pipe(string(), minLength(1))),
  ]),
  argv,
);

const summaryFinder = new SummaryFinder(
  new OpenAiSummaryGenerationService(
    new OpenAiChatCompleter(new OpenAI({ apiKey })),
  ),
  new WiktionaryDictionaryService(
    new WiktionaryPageFetcher(new DefaultJsonHttpClient(new FetchHttpClient())),
  ),
);

for await (const delta of summaryFinder.find(word, {
  locale,
  minimumCharacterCount,
})) {
  stdout.write(delta);
}

stdout.write("\n");
