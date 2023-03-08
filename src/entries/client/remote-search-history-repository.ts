import { firebaseApp, firebaseAuth } from "./firebase-app";
import configuration from "@/configuration.json";
import { type ISearchHistoryRepository } from "@/infrastructure";
import { CachedSearchHistoryRepository } from "@/infrastructure/cached-search-history-repository";
import { FirestoreSearchHistoryRepository } from "@/infrastructure/firebase/firestore-search-history-repository";

export const remoteSearchHistoryRepository: ISearchHistoryRepository =
  new CachedSearchHistoryRepository(
    new FirestoreSearchHistoryRepository(
      firebaseApp,
      firebaseAuth,
      configuration.searchHistory.batchSize
    )
  );
