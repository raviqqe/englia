import configuration from "@dictionary/application/configuration";
import {
  type CachedRepository,
  CachedSearchHistoryRepository,
  FirestoreSearchHistoryRepository,
  type SearchHistoryRepository,
} from "@dictionary/application/infrastructure";
import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";

export const remoteSearchHistoryRepository: CachedRepository &
  SearchHistoryRepository = new CachedSearchHistoryRepository(
  new FirestoreSearchHistoryRepository(
    firebaseApp,
    firebaseAuth,
    configuration.searchHistory.batchSize,
  ),
);
