import * as configuration from "@dictionary/application/configuration";
import { OpenAiChatCompleter } from "@dictionary/application/infrastructure";
import { OpenAI } from "openai";

export const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? "" }),
  configuration.ai.temperature,
);
