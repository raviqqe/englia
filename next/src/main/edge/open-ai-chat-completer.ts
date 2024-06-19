import { OpenAiChatCompleter } from "@dictionary/application/infrastructure";
import { OpenAI } from "openai";
import configuration from "@/configuration.json";

export const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? "" }),
  configuration.ai.temperature,
);
