import { z } from "zod";
import { OpenAiExampleGenerationService } from "@/infrastructure/open-ai-example-generation-service";

const apiKey = z.string().parse(process.env.OPENAI_API_KEY);
const [, , word, context] = z
  .tuple([z.string(), z.string(), z.string().min(1), z.string()])
  .parse(process.argv);

const reader = (
  await new OpenAiExampleGenerationService(apiKey).generate(word, context)
).getReader();

while (true) {
  const result = await reader.read();

  if (result.done) {
    break;
  }

  process.stdout.write(result.value);
}
