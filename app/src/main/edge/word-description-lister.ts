import { dictionaryService } from "./dictionary-service.js";
import { WordDescriptionLister } from "@/application/word-description-lister.js";

export const wordDescriptionLister = new WordDescriptionLister(
  dictionaryService,
);
