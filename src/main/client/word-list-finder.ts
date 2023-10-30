import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListFinder } from "@/application/word-list-finder.js";

export const wordListFinder = new WordListFinder(
  authenticationController,
  wordListRepository,
);
