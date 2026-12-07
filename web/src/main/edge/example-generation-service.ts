import configuration from "@dictionary/application/configuration";
import {
  AwsS3Bucket,
  AwsS3StreamCache,
  CachedExampleGenerationService,
  ExampleCache,
  type ExampleGenerationService,
  OpenAiExampleGenerationService,
} from "@dictionary/application/infrastructure";
import * as environment from "~/environment/edge.js";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";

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
