import firebase from "firebase-admin/app";
import { Auth, getAuth } from "firebase-admin/auth";

export class HttpRequestAuthorizer {
  private readonly auth: Auth;

  constructor(app: firebase.App) {
    this.auth = getAuth(app);
  }

  public async authorize(
    headers: Record<string, string | string[] | undefined>
  ): Promise<string> {
    const header = headers.authorization;

    if (!header || Array.isArray(header)) {
      throw new Error("Invalid authorization header: " + String(header));
    }

    const token = header.replace(/^Bearer /, "").trim();

    if (!token) {
      throw new Error("Token not defined");
    }

    const { uid } = await this.auth.verifyIdToken(token, true);

    return uid;
  }
}
