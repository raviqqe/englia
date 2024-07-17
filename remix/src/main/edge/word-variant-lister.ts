import { WordVariantLister } from "@dictionary/application/application";
import { dictionaryService } from "./dictionary-service.js";

export const wordVariantLister = new WordVariantLister(dictionaryService);
