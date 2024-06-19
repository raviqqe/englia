import { WordDefinitionFinder } from "@dictionary/application/application";
import { dictionaryService } from "./dictionary-service.js";

// TODO Track definition events.
export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
