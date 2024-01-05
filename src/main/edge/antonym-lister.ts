import { antonymService } from "./antonym-service.js";
import { canonicalFormFinder } from "./canonical-form-finder.js";
import { wordExistenceChecker } from "./word-existence-checker.js";
import { CachedThesaurusWordLister } from "@/application/cached-thesaurus-word-lister.js";
import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";
import * as environment from "@/environment.js";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import { IterableCache } from "@/infrastructure/iterable-cache.js";

export const antonymLister = new CachedThesaurusWordLister(
  new ThesaurusWordLister(
    antonymService,
    wordExistenceChecker,
    canonicalFormFinder,
  ),
  new IterableCache(
    new CloudflareKvCache(
      environment.cloudflare.accountId,
      environment.cloudflare.apiToken,
      environment.cloudflare.kv.namespaceId,
      ["antonyms", "aggregated", "v1"],
    ),
  ),
);
