import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import { ObjectStorageStreamCache } from "@/infrastructure/object-storage-stream-cache.js";
import { OpenAiExampleGenerationService } from "@/infrastructure/open-ai/open-ai-example-generation-service.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { VercelBlobObjectStorage } from "@/infrastructure/vercel/vercel-blob-object-storage.js";
import { type ExampleGenerationService } from "@/infrastructure.js";

export const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(
      new ObjectStorageStreamCache(
        new VercelKvCache("examples:v2"),
        new VercelBlobObjectStorage("examples/v2"),
      ),
    ),
  );
