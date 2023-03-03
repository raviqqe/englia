import { it, expect } from "vitest";
import { SearchHistorySaver } from "./search-history-saver.js";
import {
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
} from "@/infrastructure/test/index.js";

it("saves a word into a local repository", async () => {
  const word = "foo";

  await new SearchHistorySaver(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository
  ).save(word);

  expect(localSearchHistoryRepository.create).toHaveBeenCalledWith(word);
});

it("saves a word into a remote repository", async () => {
  const word = "foo";
  authenticationController.isSignedIn.mockResolvedValue(true);

  await new SearchHistorySaver(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository
  ).save(word);

  expect(remoteSearchHistoryRepository.create).toHaveBeenCalledWith(word);
});
