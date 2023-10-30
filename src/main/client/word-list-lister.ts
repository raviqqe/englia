import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";
import { WordListLister } from "@/application/word-list-lister.js";

export const wordListLister = new WordListLister(
  authenticationController,
  wordListRepository,
);
