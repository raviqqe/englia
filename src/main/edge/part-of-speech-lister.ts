import { PartOfSpeechLister } from "@/application/part-of-speech-lister.js";
import { dictionaryService } from "./dictionary-service.js";

export const partOfSpeechLister = new PartOfSpeechLister(
  dictionaryService,
);
