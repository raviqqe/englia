import { ThesaurusWordLister } from "@dictionary/application/application";
import { canonicalFormFinder } from "./canonical-form-finder.js";
import { synonymService } from "./synonym-service.js";
import { wordExistenceChecker } from "./word-existence-checker.js";

export const synonymLister = new ThesaurusWordLister(
  synonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);
