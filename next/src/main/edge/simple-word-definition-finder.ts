import { dictionaryService } from "./dictionary-service.js";
import { SimpleWordDefinitionFinder } from "@dictionary/application/application";

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);
