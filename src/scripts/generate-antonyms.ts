import { OpenAI } from "openai";
import { z } from "valibot";
import configuration from "@/configuration.json";
import { OpenAiChatCompleter } from "@/infrastructure/open-ai/open-ai-chat-completer.js";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai/open-ai-thesaurus-service.js";

// TODO Share logic with `generate-synonyms.ts`?

const apiKey = z.string().parse(process.env.OPENAI_API_KEY);
const [, , word] = z
  .tuple([z.string(), z.string(), z.string().min(1)])
  .parse(process.argv);

for await (const synonym of new OpenAiThesaurusService(
  new OpenAiChatCompleter(new OpenAI({ apiKey })),
  configuration.thesaurus.limit,
  true,
).list(word)) {
  process.stdout.write(JSON.stringify(synonym) + "\n");
}
