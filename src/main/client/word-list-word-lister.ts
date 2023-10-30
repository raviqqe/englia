import { WordListWordLister } from "@/application/word-list-word-lister.js";
import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";

export const wordListWordLister = new WordListWordLister(
  authenticationController,
  wordListRepository,
);
