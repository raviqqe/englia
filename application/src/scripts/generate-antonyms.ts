import { argv, env, stdout } from "node:process";
import { OpenAI } from "openai";
import { minLength, parse, pipe, string, tuple } from "valibot";
import configuration from "~/configuration.js";
import {
  OpenAiChatCompleter,
  OpenAiThesaurusService,
} from "~/infrastructure.js";

// TODO Share logic with `generate-synonyms.ts`?

const apiKey = parse(string(), env.OPENAI_API_KEY);
const [, , word] = parse(
  tuple([string(), string(), pipe(string(), minLength(1))]),
  argv,
);

for await (const synonym of new OpenAiThesaurusService(
  new OpenAiChatCompleter(new OpenAI({ apiKey })),
  configuration.thesaurus.limit,
  true,
).list(word)) {
  stdout.write(`${JSON.stringify(synonym)}\n`);
}
