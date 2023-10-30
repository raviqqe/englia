import { CanonicalFormFinder } from "@/application/canonical-form-finder.js";
import { dictionaryService } from "./dictionary-service.js";

export const canonicalFormFinder = new CanonicalFormFinder(
  dictionaryService,
);
