import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListCreator } from "@dictionary/application/application";

export const wordListCreator = new WordListCreator(
  authenticationController,
  wordListRepository,
);
