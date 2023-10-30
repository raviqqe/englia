import { WordListFinder } from "@/application/word-list-finder.js";
import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";

export const wordListFinder = new WordListFinder(
  authenticationController,
  wordListRepository,
);
