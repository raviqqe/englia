import { ISearchHistoryRepository } from "@/infrastructure";
import { CachedSearchHistoryRepository } from "@/infrastructure/cached-search-history-repository";
import { FirestoreSearchHistoryRepository } from "@/infrastructure/firebase/firestore-search-history-repository";
import { firebaseApp } from "./firebase-app";
import configuration from "@/configuration.json";

export const remoteSearchHistoryRepository: ISearchHistoryRepository =
  new CachedSearchHistoryRepository(
    new FirestoreSearchHistoryRepository(
      firebaseApp,
      configuration.searchHistory.batchSize
    )
  );
