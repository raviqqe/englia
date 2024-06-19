import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListWordLister } from "@dictionary/application/application";

export const wordListWordLister = new WordListWordLister(
  authenticationController,
  wordListRepository,
);
