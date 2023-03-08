import { authenticationController } from "./authentication-controller";
import { localSearchHistoryRepository } from "./local-search-history-repository";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository";
import { AccountDeleter } from "@/application/account-deleter";

export const accountDeleter = new AccountDeleter(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
);
