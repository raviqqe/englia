import { authenticationController } from "./authentication-controller";
import { wordListRepository } from "./word-list-repository";
import { WordListWordCreator } from "@/application/word-list-word-creator";

export const wordListWordCreator = new WordListWordCreator(
  authenticationController,
  wordListRepository
);
