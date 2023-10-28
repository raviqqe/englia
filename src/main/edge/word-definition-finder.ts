import { WordDefinitionFinder } from "@/application/word-definition-finder.js";
import { dictionaryService } from "./dictionary-service.js";

// TODO Track definition events.
export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);
