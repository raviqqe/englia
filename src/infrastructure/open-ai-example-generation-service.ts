import { ChatGPTAPI } from "chatgpt";
import { ExampleGenerationService } from "./example-generation-service";
import { normalizeText } from "@/domain";

const limit = 3;

export class OpenAiExampleGenerationService
  implements ExampleGenerationService
{
  private readonly api: ChatGPTAPI;

  constructor(apiKey: string) {
    this.api = new ChatGPTAPI({
      apiKey,
      completionParams: { model: "gpt-3.5-turbo" },
    });
  }

  public async generate(
    word: string,
    context: string
  ): Promise<ReadableStream<string>> {
    return new ReadableStream({
      start: async (controller) => {
        await this.api.sendMessage(this.buildPrompt(word, context), {
          stream: true,
          onProgress: (response) => {
            if (response.delta) {
              controller.enqueue(response.delta);
            }
          },
        });

        controller.close();
      },
    });
  }

  private buildPrompt(word: string, context: string): string {
    const inContext = context ? ` in the context of "${context}"` : "";

    return normalizeText(`
      Generate ${limit} usage examples of the word "${word}"${inContext}. 
      The example sentences must be preceded by a dash '-' and separated by newline characters.
      You should show only results but no prologue text.
    `);
  }
}
