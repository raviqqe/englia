import { CachedThesaurusWordLister } from "@/application/cached-thesaurus-word-lister.js";
import { canonicalFormFinder } from "./canonical-form-finder.js";
import { synonymService } from "./synonym-service.js";
import { wordExistenceChecker } from "./word-existence-checker.js";
import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";
import { IterableCache } from "@/infrastructure/iterable-cache.js";
import { CloudflareKvCache } from "@/infrastructure/cloudflare/cloudflare-kv-cache.js";
import * as environment from "@/environment.js";

export const synonymLister = new CachedThesaurusWordLister(
  new ThesaurusWordLister(
    synonymService,
    wordExistenceChecker,
    canonicalFormFinder,
  ),
  new IterableCache(
    new CloudflareKvCache(
      environment.cloudflare.accountId,
      environment.cloudflare.apiToken,
      environment.cloudflare.kv.namespaceId,
      ["synonyms", "aggregated", "v1"],
    ),
  ),
);
