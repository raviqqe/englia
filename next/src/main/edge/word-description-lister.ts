import { WordDescriptionLister } from "@dictionary/application/application";
import { dictionaryService } from "./dictionary-service.js";

export const wordDescriptionLister = new WordDescriptionLister(
  dictionaryService,
);
