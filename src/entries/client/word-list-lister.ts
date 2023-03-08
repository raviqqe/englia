import { authenticationController } from "./authentication-controller";
import { subscriptionChecker } from "./subscription-checker";
import { wordListRepository } from "./word-list-repository";
import { WordListLister } from "@/application/word-list-lister";
import configuration from "@/configuration.json";

export const wordListLister = new WordListLister(
  authenticationController,
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
);
