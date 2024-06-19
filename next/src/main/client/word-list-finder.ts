import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListFinder } from "@dictionary/application/application";

export const wordListFinder = new WordListFinder(
  authenticationController,
  wordListRepository,
);
