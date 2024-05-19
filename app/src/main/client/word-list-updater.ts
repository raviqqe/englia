import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListUpdater } from "@/application/word-list-updater.js";

export const wordListUpdater = new WordListUpdater(
  authenticationController,
  wordListRepository,
);
