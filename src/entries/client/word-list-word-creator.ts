import { WordListWordCreator } from "@/application/word-list-word-creator";
import { authenticationController } from "./authentication-controller";
import { wordListRepository } from "./word-list-repository";

export const wordListWordCreator = new WordListWordCreator(
  authenticationController,
  wordListRepository
);
