import { WordListUpdater } from "@/application/word-list-updater";
import { authenticationController } from "./authentication-controller";
import { wordListRepository } from "./word-list-repository";

export const wordListUpdater = new WordListUpdater(
  authenticationController,
  wordListRepository
);
