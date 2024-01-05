import { antonymService } from "./antonym-service.js";
import { canonicalFormFinder } from "./canonical-form-finder.js";
import { wordExistenceChecker } from "./word-existence-checker.js";
import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";

export const antonymLister = new ThesaurusWordLister(
  antonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);
