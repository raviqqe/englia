import {
  type FirebaseApp,
  type FirebaseOptions,
  initializeApp,
} from "firebase/app";

interface IFirebaseConfiguration
  extends Required<
    Pick<FirebaseOptions, "apiKey" | "authDomain" | "projectId">
  > {}

export class FirebaseInitializer {
  constructor(private readonly configuration: IFirebaseConfiguration) {}

  public initialize(): FirebaseApp {
    // TODO Enable Firestore persistence when its lite version supports it.
    return initializeApp(this.configuration);
  }
}
