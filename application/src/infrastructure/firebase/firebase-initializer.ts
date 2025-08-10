import {
  type FirebaseApp,
  type FirebaseOptions,
  initializeApp,
} from "firebase/app";
import { isBrowser } from "../utility.js";

type FirebaseConfiguration = Required<
  Pick<FirebaseOptions, "apiKey" | "projectId">
>;

export class FirebaseInitializer {
  private readonly configuration: FirebaseConfiguration;

  public constructor(configuration: FirebaseConfiguration) {
    this.configuration = configuration;
  }

  public initialize(): FirebaseApp {
    // TODO Enable Firestore persistence when its lite version supports it.
    return initializeApp({
      ...this.configuration,
      ...(isBrowser ? { authDomain: window.location.hostname } : {}),
    });
  }
}
