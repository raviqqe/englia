import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai/open-ai-thesaurus-service.js";
import { ThesaurusWordCache } from "@/infrastructure/thesaurus-word-cache.js";
import { type ThesaurusService } from "@/infrastructure.js";
import { VercelKvCache } from "@/infrastructure/redis/vercel-kv-cache.js";
import { VercelBlobObjectStorage } from "@/infrastructure/vercel/vercel-blob-object-storage.js";
import { ObjectStorageStreamCache } from "@/infrastructure/object-storage-stream-cache.js";

export const antonymService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(
    openAiChatCompleter,
    configuration.thesaurus.limit,
    true,
  ),
  new ThesaurusWordCache(
    new ObjectStorageStreamCache(
      new VercelKvCache("antonyms:v2"),
      new VercelBlobObjectStorage("antonyms/v2"),
    ),
  ),
);
