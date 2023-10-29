import { WordVariantLister } from "@/application/word-variant-lister.js";
import { dictionaryService } from "./dictionary-service.js";

export const wordVariantLister = new WordVariantLister(dictionaryService);
