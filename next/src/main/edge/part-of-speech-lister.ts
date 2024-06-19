import { PartOfSpeechLister } from "@dictionary/application/application";
import { dictionaryService } from "./dictionary-service.js";

export const partOfSpeechLister = new PartOfSpeechLister(dictionaryService);
