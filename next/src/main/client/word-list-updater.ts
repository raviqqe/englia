import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListUpdater } from "@dictionary/application/application";

export const wordListUpdater = new WordListUpdater(
  authenticationController,
  wordListRepository,
);
