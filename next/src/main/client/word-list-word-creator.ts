import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListWordCreator } from "@dictionary/application/application";

export const wordListWordCreator = new WordListWordCreator(
  authenticationController,
  wordListRepository,
);
