import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";
import { antonymService } from "./antonym-service.js";
import { wordExistenceChecker } from "./word-existence-checker.js";
import { canonicalFormFinder } from "./canonical-form-finder.js";

export const antonymLister = new ThesaurusWordLister(
  antonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);
