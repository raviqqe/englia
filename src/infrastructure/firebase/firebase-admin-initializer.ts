import { credential } from "firebase-admin";
import { ServiceAccount } from "firebase-admin/app";
import { App, getApps, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  constructor(private readonly serviceAccount: ServiceAccount) {}

  public initialize(): App {
    const [app] = getApps();

    return (
      app ?? initializeApp({ credential: credential.cert(this.serviceAccount) })
    );
  }
}
