import { Configuration, OpenAIApi } from "openai";
import { z } from "zod";
import configuration from "@/configuration.json";
import {
  OpenAiChatCompleter,
  OpenAiExampleGenerationService,
} from "@/infrastructure/open-ai.js";

const apiKey = z.string().parse(process.env.OPENAI_API_KEY);
const [, , word] = z
  .tuple([z.string(), z.string(), z.string().min(1)])
  .parse(process.argv);

for await (const delta of new OpenAiExampleGenerationService(
  new OpenAiChatCompleter(
    new OpenAIApi(new Configuration({ apiKey })),
    configuration.ai.example.temperature,
  ),
).generate(word, [], {})) {
  process.stdout.write(delta);
}
