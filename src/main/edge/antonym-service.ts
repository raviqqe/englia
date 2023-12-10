import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai/open-ai-thesaurus-service.js";
import { ThesaurusWordCache } from "@/infrastructure/thesaurus-word-cache.js";
import { type ThesaurusService } from "@/infrastructure.js";
import * as environment from "@/environment.js";
import { AwsS3StreamCache } from "@/infrastructure/aws/aws-s3-stream-cache.js";

export const antonymService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(
    openAiChatCompleter,
    configuration.thesaurus.limit,
    true,
  ),
  new ThesaurusWordCache(
    new AwsS3StreamCache(
      environment.cloudflare.r2.endpoint,
      environment.cloudflare.r2.bucket,
      ["antonyms"],
      environment.cloudflare.r2.accessKeyId,
      environment.cloudflare.r2.secretAccessKey,
    ),
  ),
);
