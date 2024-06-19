import { CachedWordListRepository , FirestoreWordListRepository } from "@dictionary/application/infrastructure";
import {
  type CachedRepository,
  type WordListRepository,
} from "@dictionary/application/infrastructure";
import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";
import configuration from "@dictionary/application/configuration";

export const wordListRepository: WordListRepository & CachedRepository =
  new CachedWordListRepository(
    new FirestoreWordListRepository(
      firebaseApp,
      firebaseAuth,
      configuration.wordList.listBatchSize,
      configuration.wordList.wordBatchSize,
    ),
  );
