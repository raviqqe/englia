import { type App, cert, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  constructor(private readonly keyFile?: string) {}

  public initialize(): App {
    return initializeApp(
      this.keyFile ? { credential: cert(this.keyFile) } : undefined,
    );
  }
}
