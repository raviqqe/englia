import { App, cert, getApps, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  constructor(
    private readonly storageBucket: string,
    private readonly keyFile?: string
  ) {}

  public initialize(): App {
    const [app] = getApps();

    return (
      app ??
      initializeApp(
        this.keyFile
          ? {
              storageBucket: this.storageBucket,
              credential: cert(this.keyFile),
            }
          : undefined
      )
    );
  }
}
