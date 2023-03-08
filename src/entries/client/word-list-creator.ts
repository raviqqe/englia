import { authenticationController } from "./authentication-controller";
import { subscriptionChecker } from "./subscription-checker";
import { wordListRepository } from "./word-list-repository";
import { WordListCreator } from "@/application/word-list-creator";
import configuration from "@/configuration.json";

export const wordListCreator = new WordListCreator(
  authenticationController,
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
);
