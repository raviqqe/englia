import { z } from "zod";
import { OpenAiExampleGenerationService } from "@/infrastructure/open-ai-example-generation-service.js";

const apiKey = z.string().parse(process.env.OPENAI_API_KEY);
const [, , word, context] = z
  .tuple([z.string(), z.string(), z.string().min(1), z.string()])
  .parse(process.argv);

for await (const delta of new OpenAiExampleGenerationService(apiKey).generate(
  word,
  { context }
)) {
  process.stdout.write(delta);
}
