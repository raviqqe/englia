import { WordListCreator } from "@/application/word-list-creator";
import { authenticationController } from "./authentication-controller";
import { subscriptionChecker } from "./subscription-checker";
import { wordListRepository } from "./word-list-repository";
import configuration from "@/configuration.json";

export const wordListCreator = new WordListCreator(
  authenticationController,
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
);
