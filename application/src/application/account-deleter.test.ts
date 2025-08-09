import { expect, it } from "vitest";
import {
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
} from "~/infrastructure/test.js";
import { AccountDeleter } from "./account-deleter.js";

it("deletes local data", async () => {
  await new AccountDeleter(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository,
  ).delete();

  expect(localSearchHistoryRepository.delete).toHaveBeenCalledOnce();
  expect(remoteSearchHistoryRepository.delete).not.toHaveBeenCalled();
});

it("deletes remote data", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  await new AccountDeleter(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository,
  ).delete();

  expect(authenticationController.deleteAccount).toHaveBeenCalledOnce();
  expect(remoteSearchHistoryRepository.delete).toHaveBeenCalledOnce();
  expect(localSearchHistoryRepository.delete).not.toHaveBeenCalled();
});
