import { WordListCreator } from "@dictionary/application/application";
import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";

export const wordListCreator = new WordListCreator(
  authenticationController,
  wordListRepository,
);
