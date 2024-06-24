import { type DictionaryService } from "@dictionary/application/infrastructure";
import * as home from "../home-edge/dictionary-service.js";

// TODO Consider removing this file and unify `edge` and `home-edge` directories.
export const dictionaryService: DictionaryService = home.dictionaryService;
