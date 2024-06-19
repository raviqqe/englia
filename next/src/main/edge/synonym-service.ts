import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import * as environment from "@/environment.js";
import { AwsS3Bucket } from "@dictionary/application/infrastructure";
import { AwsS3StreamCache } from "@dictionary/application/infrastructure";
import { CachedThesaurusService } from "@dictionary/application/infrastructure";
import { CloudflareKvCache } from "@dictionary/application/infrastructure";
import { IterableCache } from "@dictionary/application/infrastructure";
import { OpenAiThesaurusService } from "@dictionary/application/infrastructure";
import { StreamCachedThesaurusService } from "@dictionary/application/infrastructure";
import { ThesaurusWordStreamCache } from "@dictionary/application/infrastructure";
import { type ThesaurusService } from "@dictionary/application/infrastructure";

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
