import { ThesaurusService } from "@/infrastructure.js";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai.js";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import { ThesaurusWordCache } from "@/infrastructure/thesaurus-word-cache.js";
import { VercelBlobStreamCache } from "@/infrastructure/vercel/vercel-blob-stream-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import configuration from "@/configuration.json";

export const synonymService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(
    openAiChatCompleter,
    configuration.thesaurus.limit,
    false,
  ),
  new ThesaurusWordCache(
    new VercelBlobStreamCache(new VercelBlob("synonyms/v2")),
  ),
);
