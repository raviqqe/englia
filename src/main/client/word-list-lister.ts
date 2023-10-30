import { WordListLister } from "@/application/word-list-lister.js";
import { authenticationController } from "./authentication-controller.js";
import { wordListRepository } from "./word-list-repository.js";

export const wordListLister = new WordListLister(
  authenticationController,
  wordListRepository,
);
