import { FirebaseApp, FirebaseOptions, initializeApp } from "firebase/app";
import {
  enableMultiTabIndexedDbPersistence,
  getFirestore,
} from "firebase/firestore";

interface IFirebaseConfiguration
  extends Required<
    Pick<FirebaseOptions, "apiKey" | "authDomain" | "projectId">
  > {}

export class FirebaseInitializer {
  private app?: FirebaseApp;

  constructor(private readonly configuration: IFirebaseConfiguration) {}

  public async initialize(): Promise<FirebaseApp> {
    if (this.app) {
      return this.app;
    }

    this.app = initializeApp(this.configuration);

    await enableMultiTabIndexedDbPersistence(getFirestore(this.app));

    return this.app;
  }
}
