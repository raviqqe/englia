import { authenticationController } from "./authentication-controller";
import { wordListRepository } from "./word-list-repository";
import { WordListUpdater } from "@/application/word-list-updater";

export const wordListUpdater = new WordListUpdater(
  authenticationController,
  wordListRepository
);
