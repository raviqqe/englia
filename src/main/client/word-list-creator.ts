import { WordListCreator } from "@/application/word-list-creator.js";
import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";

export const wordListCreator = new WordListCreator(
  authenticationController,
  wordListRepository,
);
