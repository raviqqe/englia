import { type OpenAI } from "openai";

const defaultTemperature = 0.05;

export class OpenAiChatCompleter {
  constructor(
    private readonly openAi: OpenAI,
    private readonly temperature: number = defaultTemperature,
  ) {}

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
      model: "gpt-4",
      stream: true,
      temperature,
    });

    for await (const chunk of response) {
      for (const choice of chunk.choices) {
        if (choice.delta.content) {
          yield choice.delta.content;
        }
      }
    }
  }
}
