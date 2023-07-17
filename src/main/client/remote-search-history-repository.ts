import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";
import configuration from "@/configuration.json";
import { CachedSearchHistoryRepository } from "@/infrastructure/cached-search-history-repository.js";
import { FirestoreSearchHistoryRepository } from "@/infrastructure/firebase/firestore-search-history-repository.js";
import {
  type CachedRepository,
  type SearchHistoryRepository,
} from "@/infrastructure.js";

export const remoteSearchHistoryRepository: SearchHistoryRepository &
  CachedRepository = new CachedSearchHistoryRepository(
  new FirestoreSearchHistoryRepository(
    firebaseApp,
    firebaseAuth,
    configuration.searchHistory.batchSize,
  ),
);
