import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListCreator } from "@/application/word-list-creator.js";

export const wordListCreator = new WordListCreator(
  authenticationController,
  wordListRepository,
);
