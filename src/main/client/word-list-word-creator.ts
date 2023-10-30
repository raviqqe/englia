import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListWordCreator } from "@/application/word-list-word-creator.js";

export const wordListWordCreator = new WordListWordCreator(
  authenticationController,
  wordListRepository,
);
