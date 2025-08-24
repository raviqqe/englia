import configuration from "@dictionary/application/configuration";
import { OpenAiChatCompleter } from "@dictionary/application/infrastructure";
import { OpenAI } from "openai";
import { openAiApiKey } from "~/environment/edge.js";

export const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAI({ apiKey: openAiApiKey }),
  configuration.ai.model,
  configuration.ai.temperature,
);
