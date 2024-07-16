import { CanonicalFormFinder } from "@dictionary/application/application";
import { dictionaryService } from "./dictionary-service.js";

export const canonicalFormFinder = new CanonicalFormFinder(dictionaryService);
