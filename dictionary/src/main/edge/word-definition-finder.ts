import { dictionaryService } from "./dictionary-service.js";
import { WordDefinitionFinder } from "@/application/word-definition-finder.js";

export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
