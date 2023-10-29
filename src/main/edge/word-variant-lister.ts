import { dictionaryService } from "./dictionary-service.js";
import { WordVariantLister } from "@/application/word-variant-lister.js";

export const wordVariantLister = new WordVariantLister(dictionaryService);
