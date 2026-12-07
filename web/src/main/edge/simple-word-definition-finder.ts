import { SimpleWordDefinitionFinder } from "@dictionary/application";
import { dictionaryService } from "./dictionary-service.js";

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);
