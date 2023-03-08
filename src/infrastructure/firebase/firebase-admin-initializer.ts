import { type App, cert, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  constructor(
    private readonly storageBucket: string,
    private readonly keyFile?: string
  ) {}

  public initialize(): App {
    return initializeApp(
      this.keyFile
        ? {
            credential: cert(this.keyFile),
            storageBucket: this.storageBucket,
          }
        : undefined
    );
  }
}
