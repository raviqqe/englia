import { type App, cert, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  readonly #keyFile?: string;

  constructor(keyFile?: string) {
    this.#keyFile = keyFile;
  }

  initialize(): App {
    return initializeApp(
      this.#keyFile ? { credential: cert(this.#keyFile) } : undefined,
    );
  }
}
