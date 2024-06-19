import { OpenAiChatCompleter , OpenAiExampleGenerationService } from "@dictionary/application/infrastructure";
import { OpenAI } from "openai";
import { tuple, parse, string, minLength, pipe } from "valibot";
import configuration from "@/configuration.json";

const apiKey = parse(string(), process.env.OPENAI_API_KEY);
const [, , word] = parse(
  tuple([string(), string(), pipe(string(), minLength(1))]),
  process.argv,
);

for await (const delta of new OpenAiExampleGenerationService(
  new OpenAiChatCompleter(
    new OpenAI({ apiKey }),
    configuration.ai.example.temperature,
  ),
).generate(word, [], {})) {
  process.stdout.write(delta);
}
