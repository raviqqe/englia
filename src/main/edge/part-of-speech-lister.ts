import { dictionaryService } from "./dictionary-service.js";
import { PartOfSpeechLister } from "@/application/part-of-speech-lister.js";

export const partOfSpeechLister = new PartOfSpeechLister(dictionaryService);
