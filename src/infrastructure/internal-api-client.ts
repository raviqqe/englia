import { FirebaseApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import ky from "ky";

export class InternalApiClient {
  private readonly auth: Auth;

  constructor(app: FirebaseApp) {
    this.auth = getAuth(app);
  }

  public async suggestWords(input: string): Promise<string[]> {
    return (await this.post("/api/word-suggestions", { input })) as string[];
  }

  public async verifySubscription(token: string): Promise<boolean> {
    return (await this.post("/api/verify-subscription", { token })) as boolean;
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    await this.post("/api/acknowledge-subscription", { token });
  }

  public async updateSubscriptionStatus(): Promise<void> {
    await this.post("/api/update-subscription-status", null);
  }

  private async post(path: string, body: unknown): Promise<unknown> {
    const token = await this.auth.currentUser?.getIdToken();

    return ky
      .post(path, {
        headers: token ? { authorization: "Bearer " + token } : {},
        json: body,
      })
      .json();
  }
}
