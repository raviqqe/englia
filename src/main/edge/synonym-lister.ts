import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";
import { synonymService } from "./synonym-service.js";
import { wordExistenceChecker } from "./word-existence-checker.js";
import { canonicalFormFinder } from "./canonical-form-finder.js";

export const synonymLister = new ThesaurusWordLister(
  synonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);
