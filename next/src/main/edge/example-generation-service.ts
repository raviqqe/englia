import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@dictionary/application/infrastructure";
import { AwsS3StreamCache } from "@dictionary/application/infrastructure";
import { CachedExampleGenerationService } from "@dictionary/application/infrastructure";
import { ExampleCache } from "@dictionary/application/infrastructure";
import { OpenAiExampleGenerationService } from "@dictionary/application/infrastructure";
import { type ExampleGenerationService } from "@dictionary/application/infrastructure";

export const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(
      new AwsS3StreamCache(
        new AwsS3Bucket({
          ...environment.cloudflare.r2,
          namespace: ["examples", "v1"],
        }),
      ),
    ),
  );
