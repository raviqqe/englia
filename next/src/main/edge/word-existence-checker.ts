import { dictionaryService } from "./dictionary-service.js";
import { WordExistenceChecker } from "@dictionary/application/application";

export const wordExistenceChecker = new WordExistenceChecker(dictionaryService);
