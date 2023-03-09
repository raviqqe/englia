import { authenticationController } from "./authentication-controller";
import { firebaseApp, firebaseAuth } from "./firebase-app";
import configuration from "@/configuration.json";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository";
import { CachedWordListRepository } from "@/infrastructure/cached-word-list-repository";

const firestoreWordListRepository = new FirestoreWordListRepository(
  firebaseApp,
  firebaseAuth,
  configuration.wordList.listBatchSize,
  configuration.wordList.wordBatchSize
);

export const wordListRepository = new CachedWordListRepository(
  firestoreWordListRepository
);

if (typeof window === "object") {
  window.requestIdleCallback(
    () =>
      void (async () => {
        if (await authenticationController.isSignedIn()) {
          await firestoreWordListRepository.migrate();
        }
      })()
  );
}
