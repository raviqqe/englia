import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import { OpenAiExampleGenerationService } from "@/infrastructure/open-ai/open-ai-example-generation-service.js";
import { VercelBlobStreamCache } from "@/infrastructure/vercel/vercel-blob-stream-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import { type ExampleGenerationService } from "@/infrastructure.js";

export const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(new VercelBlobStreamCache(new VercelBlob("examples"))),
  );
