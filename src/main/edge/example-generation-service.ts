import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";
import { AwsS3StreamCache } from "@/infrastructure/aws/aws-s3-stream-cache.js";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import { OpenAiExampleGenerationService } from "@/infrastructure/open-ai/open-ai-example-generation-service.js";
import { type ExampleGenerationService } from "@/infrastructure.js";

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
