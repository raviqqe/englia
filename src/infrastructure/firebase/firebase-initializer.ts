import {
  type FirebaseApp,
  type FirebaseOptions,
  getApps,
  initializeApp,
  FirebaseError,
} from "firebase/app";
import {
  enableMultiTabIndexedDbPersistence,
  getFirestore,
} from "firebase/firestore";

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

    if (typeof window === "object") {
      try {
        await enableMultiTabIndexedDbPersistence(getFirestore(app));
      } catch (error) {
        if (error instanceof FirebaseError && error.code !== "unimplemented") {
          throw error;
        }
      }
    }

    return app;
  }
}
