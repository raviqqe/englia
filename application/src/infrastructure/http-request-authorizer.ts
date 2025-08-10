import type { App } from "firebase-admin/app";
import { type Auth, getAuth } from "firebase-admin/auth";

export class HttpRequestAuthorizer {
  private readonly auth: Auth;

  public constructor(app: App) {
    this.auth = getAuth(app);
  }

  public async authorize(header: string | null): Promise<string> {
    if (!header || Array.isArray(header)) {
      throw new Error(`Invalid authorization header: ${String(header)}`);
    }

    const token = header.replace(/^Bearer /, "").trim();

    if (!token) {
      throw new Error("Token not defined");
    }

    const { uid } = await this.auth.verifyIdToken(token, true);

    return uid;
  }
}
