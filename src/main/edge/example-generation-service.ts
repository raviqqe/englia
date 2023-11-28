import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import { OpenAiExampleGenerationService } from "@/infrastructure/open-ai/open-ai-example-generation-service.js";
import { type ExampleGenerationService } from "@/infrastructure.js";
import { ObjectStorageStreamCache } from "@/infrastructure/object-storage-stream-cache.js";
import { VercelBlobObjectStorage } from "@/infrastructure/vercel/vercel-blob-object-storage.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";

export const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(
      new ObjectStorageStreamCache(
        new VercelKvCache("examples", configuration.examples.expiry),
        new VercelBlobObjectStorage("examples"),
      ),
    ),
  );
