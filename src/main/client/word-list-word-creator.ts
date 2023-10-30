import { WordListWordCreator } from "@/application/word-list-word-creator.js";
import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";

export const wordListWordCreator = new WordListWordCreator(
  authenticationController,
  wordListRepository,
);
