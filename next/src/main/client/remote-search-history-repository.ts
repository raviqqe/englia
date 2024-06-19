import { CachedSearchHistoryRepository , FirestoreSearchHistoryRepository } from "@dictionary/application/infrastructure";
import {
  type CachedRepository,
  type SearchHistoryRepository,
} from "@dictionary/application/infrastructure";
import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";
import configuration from "@dictionary/application/configuration";

export const remoteSearchHistoryRepository: SearchHistoryRepository &
  CachedRepository = new CachedSearchHistoryRepository(
  new FirestoreSearchHistoryRepository(
    firebaseApp,
    firebaseAuth,
    configuration.searchHistory.batchSize,
  ),
);
