import { dictionaryService } from "./dictionary-service.js";
import { WordVariantLister } from "@dictionary/application/application";

export const wordVariantLister = new WordVariantLister(dictionaryService);
