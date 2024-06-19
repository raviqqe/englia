import { dictionaryService } from "./dictionary-service.js";
import { CanonicalFormFinder } from "@dictionary/application/application";

export const canonicalFormFinder = new CanonicalFormFinder(dictionaryService);
