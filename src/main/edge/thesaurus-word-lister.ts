import { canonicalFormFinder } from "./canonical-form-finder.js";
import { synonymService } from "./synonym-service.js";
import { wordExistenceChecker } from "./word-existence-checker.js";
import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";

export const thesaurusWordLister = new ThesaurusWordLister(
  synonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);
