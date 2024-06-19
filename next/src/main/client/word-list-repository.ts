import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";
import configuration from "@/configuration.json";
import { CachedWordListRepository } from "@dictionary/application/infrastructure";
import { FirestoreWordListRepository } from "@dictionary/application/infrastructure";
import {
  type CachedRepository,
  type WordListRepository,
} from "@dictionary/application/infrastructure";

export const wordListRepository: WordListRepository & CachedRepository =
  new CachedWordListRepository(
    new FirestoreWordListRepository(
      firebaseApp,
      firebaseAuth,
      configuration.wordList.listBatchSize,
      configuration.wordList.wordBatchSize,
    ),
  );
