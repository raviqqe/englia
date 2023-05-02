import { z } from "zod";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai/open-ai-thesaurus-service";
import { Configuration, OpenAIApi } from "openai";
import { OpenAiChatCompleter } from "@/infrastructure/open-ai/open-ai-chat-completer";

const apiKey = z.string().parse(process.env.OPENAI_API_KEY);
const [, , word] = z
  .tuple([z.string(), z.string(), z.string().min(1)])
  .parse(process.argv);

for await (const synonym of new OpenAiThesaurusService(
  new OpenAiChatCompleter(new OpenAIApi(new Configuration({ apiKey })))
).list(word)) {
  process.stdout.write(JSON.stringify(synonym) + "\n");
}
