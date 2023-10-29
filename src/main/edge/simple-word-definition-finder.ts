import { dictionaryService } from "./dictionary-service.js";
import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);
