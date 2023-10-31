import { OpenAI } from "openai";
import configuration from "@/configuration.json";
import { OpenAiChatCompleter } from "@/infrastructure/open-ai/open-ai-chat-completer.js";

export const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? "" }),
  configuration.ai.temperature,
);
