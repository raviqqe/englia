import { dictionaryService } from "./dictionary-service.js";
import { WordDefinitionFinder } from "@dictionary/application/application";

// TODO Track definition events.
export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
