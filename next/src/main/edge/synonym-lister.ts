import { canonicalFormFinder } from "./canonical-form-finder.js";
import { synonymService } from "./synonym-service.js";
import { wordExistenceChecker } from "./word-existence-checker.js";
import { ThesaurusWordLister } from "@dictionary/application/application";

export const synonymLister = new ThesaurusWordLister(
  synonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);
