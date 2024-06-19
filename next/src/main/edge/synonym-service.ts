import { AwsS3Bucket , AwsS3StreamCache , CachedThesaurusService , CloudflareKvCache , IterableCache , OpenAiThesaurusService , StreamCachedThesaurusService , ThesaurusWordStreamCache } from "@dictionary/application/infrastructure";
import { type ThesaurusService } from "@dictionary/application/infrastructure";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@dictionary/application/configuration";
import * as environment from "@/environment.js";

export const synonymService: ThesaurusService = new CachedThesaurusService(
  new StreamCachedThesaurusService(
    new OpenAiThesaurusService(
      openAiChatCompleter,
      configuration.thesaurus.limit,
      false,
    ),
    new ThesaurusWordStreamCache(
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
