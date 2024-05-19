import { dictionaryService } from "./dictionary-service.js";
import { CanonicalFormFinder } from "@/application/canonical-form-finder.js";

export const canonicalFormFinder = new CanonicalFormFinder(dictionaryService);
