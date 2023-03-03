import { it, expect } from "vitest";
import { AccountDeleter } from "./account-deleter.js";
import {
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
} from "@/infrastructure/test/index.js";

it("deletes local data", async () => {
  await new AccountDeleter(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository
  ).delete();

  expect(localSearchHistoryRepository.delete).toHaveBeenCalledOnce();
  expect(remoteSearchHistoryRepository.delete).not.toHaveBeenCalled();
});

it("deletes remote data", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  await new AccountDeleter(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository
  ).delete();

  expect(authenticationController.deleteAccount).toHaveBeenCalledOnce();
  expect(remoteSearchHistoryRepository.delete).toHaveBeenCalledOnce();
  expect(localSearchHistoryRepository.delete).not.toHaveBeenCalled();
});
