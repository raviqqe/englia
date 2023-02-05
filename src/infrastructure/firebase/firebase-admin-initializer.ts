import {
  App,
  applicationDefault,
  getApps,
  initializeApp,
} from "firebase-admin/app";

export class FirebaseAdminInitializer {
  public initialize(): App {
    const [app] = getApps();

    return app ?? initializeApp({ credential: applicationDefault() });
  }
}
