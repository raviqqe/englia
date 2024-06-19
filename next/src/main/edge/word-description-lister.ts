import { dictionaryService } from "./dictionary-service.js";
import { WordDescriptionLister } from "@dictionary/application/application";

export const wordDescriptionLister = new WordDescriptionLister(
  dictionaryService,
);
