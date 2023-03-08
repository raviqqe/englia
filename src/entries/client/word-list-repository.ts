import { firebaseApp } from "./firebase-app";
import configuration from "@/configuration.json";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository";

export const wordListRepository = new FirestoreWordListRepository(
  firebaseApp,
  configuration.wordList.listBatchSize,
  configuration.wordList.wordBatchSize
);
