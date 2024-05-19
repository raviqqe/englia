import { dictionaryService } from "./dictionary-service.js";
import { WordDefinitionFinder } from "@/application/word-definition-finder.js";

// TODO Track definition events.
export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
