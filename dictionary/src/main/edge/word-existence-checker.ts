import { dictionaryService } from "./dictionary-service.js";
import { WordExistenceChecker } from "@/application/word-existence-checker.js";

export const wordExistenceChecker = new WordExistenceChecker(dictionaryService);
