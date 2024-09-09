import { type App, cert, getApps, initializeApp } from "firebase-admin/app";

export class FirebaseAdminInitializer {
  constructor(private readonly keyFile?: string) {}

  public initialize(): App {
    // TODO Remove a getApps call if dev server is fixed in Next.js.
    return (
      getApps()[0] ??
      initializeApp(
        this.keyFile ? { credential: cert(this.keyFile) } : undefined,
      )
    );
  }
}
