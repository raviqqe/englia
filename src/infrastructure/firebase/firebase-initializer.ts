import {
  type FirebaseApp,
  type FirebaseOptions,
  initializeApp,
  FirebaseError,
} from "firebase/app";
import {
  enableMultiTabIndexedDbPersistence,
  getFirestore,
} from "firebase/firestore/lite";

interface IFirebaseConfiguration
  extends Required<
    Pick<FirebaseOptions, "apiKey" | "authDomain" | "projectId">
  > {}

export class FirebaseInitializer {
  constructor(private readonly configuration: IFirebaseConfiguration) {}

  public initialize(): FirebaseApp {
    const app = initializeApp(this.configuration);

    if (typeof window === "object") {
      // We can't await this because Next.js doesn't support top-level await completely.
      // TODO Enable persistence synchronously.
      // https://github.com/vercel/next.js/issues/43382
      enableMultiTabIndexedDbPersistence(getFirestore(app)).catch((error) => {
        if (error instanceof FirebaseError && error.code !== "unimplemented") {
          throw error;
        }
      });
    }

    return app;
  }
}
