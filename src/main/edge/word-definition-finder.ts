import { WordDefinitionFinder } from "@/application/word-definition-finder.js";
import { dictionaryService } from "./dictionary-service.js";

export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
