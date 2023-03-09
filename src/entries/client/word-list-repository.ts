import { authenticationController } from "./authentication-controller";
import { firebaseApp, firebaseAuth } from "./firebase-app";
import configuration from "@/configuration.json";
import { FirestoreWordListRepository } from "@/infrastructure/firebase/firestore-word-list-repository";

export const wordListRepository = new FirestoreWordListRepository(
  firebaseApp,
  firebaseAuth,
  configuration.wordList.listBatchSize,
  configuration.wordList.wordBatchSize
);

if (typeof window === "object") {
  window.requestIdleCallback(
    () =>
      void (async () => {
        if (await authenticationController.isSignedIn()) {
          await wordListRepository.migrate();
        }
      })()
  );
}
