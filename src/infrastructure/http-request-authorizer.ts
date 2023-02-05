import firebase from "firebase-admin/app";
import { Auth, getAuth } from "firebase-admin/auth";

export class HttpRequestAuthorizer {
  private readonly auth: Auth;

  constructor(app: firebase.App) {
    this.auth = getAuth(app);
  }

  public async authorize(authorizationHeader?: string): Promise<string> {
    const token = authorizationHeader?.replace(/^Bearer /, "").trim();

    if (!token) {
      throw new Error("Token not defined");
    }

    const { uid } = await this.auth.verifyIdToken(token);

    return uid;
  }
}
