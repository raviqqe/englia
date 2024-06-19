import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListLister } from "@dictionary/application/application";

export const wordListLister = new WordListLister(
  authenticationController,
  wordListRepository,
);
