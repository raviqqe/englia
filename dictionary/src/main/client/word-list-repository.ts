import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";
import configuration from "@/configuration.json";
import { CachedWordListRepository } from "@/infrastructure/cached-word-list-repository.js";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository.js";
import {
  type CachedRepository,
  type WordListRepository,
} from "@/infrastructure.js";

export const wordListRepository: WordListRepository & CachedRepository =
  new CachedWordListRepository(
    new FirestoreWordListRepository(
      firebaseApp,
      firebaseAuth,
      configuration.wordList.listBatchSize,
      configuration.wordList.wordBatchSize,
    ),
  );
