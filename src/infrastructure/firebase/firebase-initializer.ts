import {
  type FirebaseApp,
  type FirebaseOptions,
  getApps,
  initializeApp,
} from "firebase/app";
import {
  enableMultiTabIndexedDbPersistence,
  getFirestore,
} from "firebase/firestore";
import { type FirebaseError } from "firebase-admin";

interface IFirebaseConfiguration
  extends Required<
    Pick<FirebaseOptions, "apiKey" | "authDomain" | "projectId">
  > {}

export class FirebaseInitializer {
  constructor(private readonly configuration: IFirebaseConfiguration) {}

  public async initialize(): Promise<FirebaseApp> {
    let [app] = getApps();

    if (app) {
      return app;
    }

    app = initializeApp(this.configuration);

    try {
      await enableMultiTabIndexedDbPersistence(getFirestore(app));
    } catch (error) {
      if ((error as FirebaseError).code !== "unimplemented") {
        throw error;
      }
    }

    return app;
  }
}
