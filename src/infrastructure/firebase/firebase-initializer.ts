import {
  type FirebaseApp,
  type FirebaseOptions,
  initializeApp,
} from "firebase/app";
import { isBrowser } from "@/app/utility.js";

interface FirebaseConfiguration
  extends Required<Pick<FirebaseOptions, "apiKey" | "projectId">> {}

export class FirebaseInitializer {
  constructor(private readonly configuration: FirebaseConfiguration) {}

  public initialize(): FirebaseApp {
    // TODO Enable Firestore persistence when its lite version supports it.
    return initializeApp({
      ...this.configuration,
      ...(isBrowser ? { authDomain: window.location.hostname } : {}),
    });
  }
}
