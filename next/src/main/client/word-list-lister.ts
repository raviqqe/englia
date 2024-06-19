import { WordListLister } from "@dictionary/application/application";
import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";

export const wordListLister = new WordListLister(
  authenticationController,
  wordListRepository,
);
