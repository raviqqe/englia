import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository";
import { firebaseApp } from "./firebase-app";
import configuration from "@/configuration.json";

export const wordListRepository = new FirestoreWordListRepository(
  firebaseApp,
  configuration.wordList.listBatchSize,
  configuration.wordList.wordBatchSize
);
