import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { ObjectStorageStreamCache } from "@/infrastructure/object-storage-stream-cache.js";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai/open-ai-thesaurus-service.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { ThesaurusWordCache } from "@/infrastructure/thesaurus-word-cache.js";
import { VercelBlobObjectStorage } from "@/infrastructure/vercel/vercel-blob-object-storage.js";
import { type ThesaurusService } from "@/infrastructure.js";

export const synonymService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(
    openAiChatCompleter,
    configuration.thesaurus.limit,
    false,
  ),
  new ThesaurusWordCache(
    new ObjectStorageStreamCache(
      new VercelKvCache("synonyms:v2"),
      new VercelBlobObjectStorage("synonyms/v2"),
    ),
  ),
);
