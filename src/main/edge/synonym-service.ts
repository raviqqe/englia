import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";
import { AwsS3StreamCache } from "@/infrastructure/aws/aws-s3-stream-cache.js";
import { StreamCachedThesaurusService } from "@/infrastructure/stream-cached-thesaurus-service.js";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai/open-ai-thesaurus-service.js";
import { ThesaurusWordCache } from "@/infrastructure/thesaurus-word-cache.js";
import { type ThesaurusService } from "@/infrastructure.js";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import * as environment from "@/environment.js";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { IterableCache } from "@/infrastructure/iterable-cache.js";

export const synonymService: ThesaurusService = new CachedThesaurusService(
  new StreamCachedThesaurusService(
    new OpenAiThesaurusService(
      openAiChatCompleter,
      configuration.thesaurus.limit,
      false,
    ),
    new ThesaurusWordCache(
      new AwsS3StreamCache(
        new AwsS3Bucket({
          ...environment.cloudflare.r2,
          namespace: ["synonyms", "v1"],
        }),
      ),
    ),
  ),
  new IterableCache(
    new CloudflareKvCache(
      environment.cloudflare.accountId,
      environment.cloudflare.apiToken,
      environment.cloudflare.kv.namespaceId,
      ["synonyms", "v1"],
    ),
  ),
);
