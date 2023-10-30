import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";
import { dictionaryService } from "./dictionary-service.js";

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);
