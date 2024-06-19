import { dictionaryService } from "./dictionary-service.js";
import { WordDefinitionFinder } from "@dictionary/application/application";

export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
