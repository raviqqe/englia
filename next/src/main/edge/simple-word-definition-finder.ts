import { SimpleWordDefinitionFinder } from "@dictionary/application/application";
import { dictionaryService } from "./dictionary-service.js";

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);
