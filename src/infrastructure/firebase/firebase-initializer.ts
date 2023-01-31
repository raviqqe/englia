import {
  FirebaseApp,
  FirebaseOptions,
  getApp,
  initializeApp,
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
    try {
      return getApp();
    } catch (_) {
      // TODO Report the error above manually.
      const app = initializeApp(this.configuration);

      await enableMultiTabIndexedDbPersistence(getFirestore(app));

      return app;
    }
  }
}
