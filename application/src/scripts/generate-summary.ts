import { DefaultJsonHttpClient, FetchHttpClient } from "@dictionary/http";
import { WiktionaryPageFetcher } from "@dictionary/wiktionary/infrastructure";
import { OpenAI } from "openai";
import { minLength, parse, pipe, string, tuple } from "valibot";
import {
  OpenAiChatCompleter,
  OpenAiSummaryGenerationService,
  WiktionaryDictionaryService,
} from "../infrastructure.js";
import configuration from "@dictionary/application/configuration";

const minimumCharacterCount = 128;

const apiKey = parse(string(), process.env.OPENAI_API_KEY);
const [, , word] = parse(
  tuple([string(), string(), pipe(string(), minLength(1))]),
  process.argv,
);

const dictionaryService = new WiktionaryDictionaryService(
  new WiktionaryPageFetcher(new DefaultJsonHttpClient(new FetchHttpClient())),
);
const summaryService = new OpenAiSummaryGenerationService(
  new OpenAiChatCompleter(new OpenAI({ apiKey }), configuration.ai.temperature),
);

const definition = await dictionaryService.search(word);

if (!definition) {
  throw new Error(`No word definition found for "${word}"`);
}

for await (const delta of summaryService.generate(word, definition, {
  locale: "en-US",
  minimumCharacterCount,
})) {
  process.stdout.write(delta);
}

process.stdout.write("\n");
