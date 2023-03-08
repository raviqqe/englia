import { AccountDeleter } from "@/application/account-deleter";
import { authenticationController } from "./authentication-controller";
import { localSearchHistoryRepository } from "./local-search-history-repository";
import { remoteSearchHistoryRepository } from "./remote-search-history-repository";

export const accountDeleter = new AccountDeleter(
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository
);
