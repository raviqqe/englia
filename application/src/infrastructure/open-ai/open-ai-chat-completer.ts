import type { OpenAI } from "openai";

const defaultTemperature = 0.05;

export class OpenAiChatCompleter {
  private readonly openAi: OpenAI;
  private readonly temperature: number = defaultTemperature;

  public constructor(openAi: OpenAI, temperature: number = defaultTemperature) {
    this.openAi = openAi;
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
      model: "gpt-4o",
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
