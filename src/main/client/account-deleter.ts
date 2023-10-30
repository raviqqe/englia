import { authenticationController } from "./authentication-controller.js";
import { localSearchHistoryRepository } from "./local-search-history-repository.js";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository.js";
import { AccountDeleter } from "@/application/account-deleter.js";

export const accountDeleter = new AccountDeleter(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
);
