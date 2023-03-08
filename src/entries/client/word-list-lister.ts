import { WordListLister } from "@/application/word-list-lister";
import { authenticationController } from "./authentication-controller";
import { subscriptionChecker } from "./subscription-checker";
import { wordListRepository } from "./word-list-repository";
import configuration from "@/configuration.json";

export const wordListLister = new WordListLister(
  authenticationController,
  subscriptionChecker,
  wordListRepository,
  configuration.wordList.limit
);
