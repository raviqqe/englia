import { type IncomingMessage } from "http";
import { toIterable } from "@raviqqe/hidash/stream";
import { ChatCompletionRequestMessageRoleEnum, type OpenAIApi } from "openai";
import { z } from "zod";

const deltaResponseSchema = z.object({
  choices: z.array(
    z.object({
      delta: z.object({ content: z.optional(z.string()) }),
    })
  ),
});

export class OpenAiChatCompleter {
  constructor(private readonly api: OpenAIApi) {}

  public complete(prompt: string): AsyncIterable<string> {
    return toIterable(
      new ReadableStream({
        start: async (controller) => {
          const decoder = new TextDecoder();
          const response = await this.api.createChatCompletion(
            {
              messages: [
                {
                  content: prompt,
                  role: ChatCompletionRequestMessageRoleEnum.User,
                },
              ],
              model: "gpt-3.5-turbo",
              stream: true,
              temperature: 0.05,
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
}
