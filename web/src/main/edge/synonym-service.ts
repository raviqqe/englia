import configuration from "@dictionary/application/configuration";
import {
  BucketStreamCache,
  CachedThesaurusService,
  IterableCache,
  OpenAiThesaurusService,
  StreamCachedThesaurusService,
  type ThesaurusService,
  ThesaurusWordStreamCache,
} from "@dictionary/application/infrastructure";
import {
  CloudflareBindingKvCache,
  CloudflareR2Bucket,
} from "@dictionary/application/infrastructure/edge";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";

export const synonymService: ThesaurusService = new CachedThesaurusService(
  new StreamCachedThesaurusService(
    new OpenAiThesaurusService(
      openAiChatCompleter,
      configuration.thesaurus.limit,
      false,
    ),
    new ThesaurusWordStreamCache(
      new BucketStreamCache(new CloudflareR2Bucket(["synonyms", "v1"])),
    ),
  ),
  new IterableCache(new CloudflareBindingKvCache(["synonyms", "v1"])),
);
