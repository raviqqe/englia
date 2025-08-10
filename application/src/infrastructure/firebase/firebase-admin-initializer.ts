import { type App, cert, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  private readonly keyFile?: string;

  public constructor(keyFile?: string) {
    this.keyFile = keyFile;
  }

  public initialize(): App {
    return initializeApp(
      this.keyFile ? { credential: cert(this.keyFile) } : undefined,
    );
  }
}
