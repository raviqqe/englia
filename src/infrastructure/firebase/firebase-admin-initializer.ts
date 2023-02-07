import { credential, ServiceAccount } from "firebase-admin";
import { App, getApps, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  constructor(private readonly serviceAccount?: ServiceAccount) {}

  public initialize(): App {
    const [app] = getApps();

    return (
      app ??
      initializeApp(
        this.serviceAccount
          ? { credential: credential.cert(this.serviceAccount) }
          : {}
      )
    );
  }
}
