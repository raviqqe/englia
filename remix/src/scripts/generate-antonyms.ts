import * as configuration from "@dictionary/application/configuration";
import {
  OpenAiChatCompleter,
  OpenAiThesaurusService,
} from "@dictionary/application/infrastructure";
import { OpenAI } from "openai";
import { minLength, parse, pipe, string, tuple } from "valibot";

// TODO Share logic with `generate-synonyms.ts`?

const apiKey = parse(string(), process.env.OPENAI_API_KEY);
const [, , word] = parse(
  tuple([string(), string(), pipe(string(), minLength(1))]),
  process.argv,
);

for await (const synonym of new OpenAiThesaurusService(
  new OpenAiChatCompleter(new OpenAI({ apiKey })),
  configuration.thesaurus.limit,
  true,
).list(word)) {
  process.stdout.write(JSON.stringify(synonym) + "\n");
}
