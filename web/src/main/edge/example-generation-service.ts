import configuration from "@dictionary/application/configuration";
import {
  BucketStreamCache,
  CachedExampleGenerationService,
  ExampleCache,
  type ExampleGenerationService,
  OpenAiExampleGenerationService,
} from "@dictionary/application/infrastructure";
import { CloudflareR2Bucket } from "@dictionary/application/infrastructure/edge";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";

export const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(
      new BucketStreamCache(new CloudflareR2Bucket(["examples", "v1"])),
    ),
  );
