import { WordDefinitionFinder } from "@dictionary/application/application";
import { dictionaryService } from "./dictionary-service.js";

export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
