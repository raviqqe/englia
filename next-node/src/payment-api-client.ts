import type * as infrastructure from "@dictionary/application/infrastructure";
import type { Auth } from "firebase/auth";
import { Client } from "onerpc/client";
import type * as purchaseTokenApi from "./app/api/payments/purchase-tokens/route.js";
import type * as subscriptionAcknowledgmentApi from "./app/api/payments/subscriptions/acknowledgments/route.js";
import type * as subscriptionUpdateApi from "./app/api/payments/subscriptions/updates/route.js";
import type * as subscriptionVerificationApi from "./app/api/payments/subscriptions/verifications/route.js";

export class PaymentApiClient implements infrastructure.PaymentApiClient {
  private readonly auth: Auth;
  private readonly client: Client;

  public constructor(auth: Auth, baseUrl: string) {
    this.auth = auth;
    this.client = new Client(async () => ({
      baseUrl,
      headers: await this.getHeaders(),
    }));
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    return (
      await this.client.query<typeof purchaseTokenApi.GET>(
        "/api/payments/purchase-tokens",
        token,
      )
    ).used;
  }

  public async verifySubscription(token: string): Promise<boolean> {
    return this.client.mutate<typeof subscriptionVerificationApi.POST>(
      "/api/payments/subscriptions/verifications",
      token,
    );
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    return this.client.mutate<typeof subscriptionAcknowledgmentApi.POST>(
      "/api/payments/subscriptions/acknowledgments",
      token,
    );
  }

  public async updateSubscriptionStatus(): Promise<void> {
    return this.client.mutate<typeof subscriptionUpdateApi.POST>(
      "/api/payments/subscriptions/updates",
      undefined,
    );
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await this.auth.currentUser?.getIdToken();

    return token ? { authorization: `Bearer ${token}` } : {};
  }
}
