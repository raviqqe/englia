import configuration from "@dictionary/application/configuration";
import {
  OpenAiChatCompleter,
  OpenAiSummaryGenerationService,
} from "@dictionary/application/infrastructure";
import { OpenAI } from "openai";
import { minLength, parse, pipe, string, tuple } from "valibot";

const minimumCharacterCount = 64;

const apiKey = parse(string(), process.env.OPENAI_API_KEY);
const [, , word] = parse(
  tuple([string(), string(), pipe(string(), minLength(1))]),
  process.argv,
);

for await (const delta of new OpenAiSummaryGenerationService(
  new OpenAiChatCompleter(new OpenAI({ apiKey }), configuration.ai.temperature),
).generate(
  word,
  { etymologies: [] },
  { locale: "en-US", minimumCharacterCount },
)) {
  process.stdout.write(delta);
}

process.stdout.write("\n");
