import { AwsS3Bucket , AwsS3StreamCache , CachedExampleGenerationService , ExampleCache , OpenAiExampleGenerationService } from "@dictionary/application/infrastructure";
import { type ExampleGenerationService } from "@dictionary/application/infrastructure";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@dictionary/application/configuration";
import * as environment from "@/environment.js";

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
