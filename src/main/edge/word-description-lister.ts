import { WordDescriptionLister } from "@/application/word-description-lister.js";
import { dictionaryService } from "./dictionary-service.js";

export const wordDescriptionLister = new WordDescriptionLister(
  dictionaryService,
);
