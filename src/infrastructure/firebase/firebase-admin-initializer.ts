import { App, cert, getApps, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  constructor(private readonly keyFile?: string) {}

  public initialize(): App {
    const [app] = getApps();

    return (
      app ??
      initializeApp(
        this.keyFile ? { credential: cert(this.keyFile) } : undefined
      )
    );
  }
}
