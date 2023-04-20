import { type IncomingMessage } from "http";
import { iterable } from "@raviqqe/hidash";
import {
  ChatCompletionRequestMessageRoleEnum,
  Configuration,
  OpenAIApi,
} from "openai";
import { z } from "zod";
import {
  type ExampleGenerationService,
  type ExampleGenerationOptions,
} from "./example-generation-service";
import { normalizeText } from "@/domain";

const limit = 3;

const deltaResponseSchema = z.object({
  choices: z.array(
    z.object({
      delta: z.object({ content: z.optional(z.string()) }),
    })
  ),
});

export class OpenAiExampleGenerationService
  implements ExampleGenerationService
{
  private readonly api: OpenAIApi;

  constructor(apiKey: string) {
    this.api = new OpenAIApi(new Configuration({ apiKey }));
  }

  public generate(
    word: string,
    options: ExampleGenerationOptions
  ): AsyncIterable<string> {
    return iterable(
      new ReadableStream({
        start: async (controller) => {
          const decoder = new TextDecoder();
          const response = await this.api.createChatCompletion(
            {
              messages: [
                {
                  content: this.buildPrompt(word, options),
                  role: ChatCompletionRequestMessageRoleEnum.User,
                },
              ],
              model: "gpt-3.5-turbo",
              stream: true,
            },
            { responseType: "stream" }
          );

          const message = response.data as unknown as IncomingMessage;

          message.on("data", (data: Buffer) => {
            for (const rawResponse of decoder
              .decode(data)
              .split("\n")
              .map((text) => text.replace(/^data: /, "").trim())
              .filter(Boolean)) {
              if (rawResponse === "[DONE]") {
                controller.close();
                break;
              }

              const response = deltaResponseSchema.parse(
                JSON.parse(rawResponse)
              );

              for (const choice of response.choices) {
                if (choice.delta.content) {
                  controller.enqueue(choice.delta.content);
                }
              }
            }
          });
        },
      })
    );
  }

  private buildPrompt(
    word: string,
    { definition, context }: ExampleGenerationOptions
  ): string {
    const withDefinition = definition
      ? ` based on the definition of the word "${word}" that is "${definition}"`
      : "";
    const inContext = context ? ` in the context of "${context}"` : "";

    return normalizeText(`
      Generate ${limit} sentences of example usage of the word "${word}"${withDefinition}${inContext}. 
      Each example sentence must start at a new line.
      Each example sentence must start immediately in each line and end with proper punctuation.
      You should show only results with no prologue text.
      If you cannot show any example sentences, you must output nothing.
    `);
  }
}
