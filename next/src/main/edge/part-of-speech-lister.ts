import { dictionaryService } from "./dictionary-service.js";
import { PartOfSpeechLister } from "@dictionary/application/application";

export const partOfSpeechLister = new PartOfSpeechLister(dictionaryService);
