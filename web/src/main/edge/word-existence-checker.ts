import { WordExistenceChecker } from "@dictionary/application";
import { dictionaryService } from "./dictionary-service.js";

export const wordExistenceChecker = new WordExistenceChecker(dictionaryService);
