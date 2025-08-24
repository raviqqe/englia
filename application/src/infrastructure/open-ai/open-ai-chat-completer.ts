import type { OpenAI } from "openai";

type Model = Parameters<OpenAI["chat"]["completions"]["create"]>[0]["model"];

const defaultTemperature = 0.05;

export class OpenAiChatCompleter {
  private readonly openAi: OpenAI;
  private readonly model: Model;
  private readonly temperature: number = defaultTemperature;

  public constructor(
    openAi: OpenAI,
    model: Model,
    temperature: number = defaultTemperature,
  ) {
    this.openAi = openAi;
    this.model = model;
    this.temperature = temperature;
  }

  public async *complete(
    prompt: string,
    temperature: number = this.temperature,
  ): AsyncIterable<string> {
    const response = await this.openAi.chat.completions.create({
      messages: [
        {
          content: prompt,
          role: "user",
        },
      ],
      model: this.model,
      stream: true,
      temperature,
    });

    for await (const chunk of response) {
      for (const {
        delta: { content },
      } of chunk.choices) {
        if (content) {
          yield content;
        }
      }
    }
  }
}
