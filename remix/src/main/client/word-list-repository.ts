import configuration from "@dictionary/application/configuration";
import {
  type CachedRepository,
  CachedWordListRepository,
  FirestoreWordListRepository,
  type WordListRepository,
} from "@dictionary/application/infrastructure";
import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";

export const wordListRepository: CachedRepository & WordListRepository =
  new CachedWordListRepository(
    new FirestoreWordListRepository(
      firebaseApp,
      firebaseAuth,
      configuration.wordList.listBatchSize,
      configuration.wordList.wordBatchSize,
    ),
  );
