import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListWordLister } from "@/application/word-list-word-lister.js";

export const wordListWordLister = new WordListWordLister(
  authenticationController,
  wordListRepository,
);
