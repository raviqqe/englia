import { WordExistenceChecker } from "@/application/word-existence-checker.js";
import { dictionaryService } from "./dictionary-service.js";

export const wordExistenceChecker = new WordExistenceChecker(dictionaryService);
