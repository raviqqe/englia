import type * as infrastructure from "@dictionary/application/infrastructure";
import { type Auth } from "firebase/auth";
import { Client } from "onerpc/client";
import type * as purchaseTokenApi from "@/app/api/payments/purchase-tokens/route.js";
import type * as subscriptionAcknowledgmentApi from "@/app/api/payments/subscriptions/acknowledgments/route.js";
import type * as subscriptionUpdateApi from "@/app/api/payments/subscriptions/updates/route.js";
import type * as subscriptionVerificationApi from "@/app/api/payments/subscriptions/verifications/route.js";

export class PaymentApiClient implements infrastructure.PaymentApiClient {
  private readonly client: Client;

  constructor(
    private readonly auth: Auth,
    baseUrl: string,
  ) {
    this.client = new Client(async () => ({
      baseUrl,
      headers: await this.getHeaders(),
    }));
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    try {
      return (
        await this.client.query<typeof purchaseTokenApi.GET>(
          "/api/payments/purchase-tokens",
          token,
        )
      ).used;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);
      throw error;
    }
  }

  public async verifySubscription(token: string): Promise<boolean> {
    try {
      return this.client.mutate<typeof subscriptionVerificationApi.POST>(
        "/api/payments/subscriptions/verifications",
        token,
      );
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);
      throw error;
    }
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    return this.client.mutate<typeof subscriptionAcknowledgmentApi.POST>(
      "/api/payments/subscriptions/acknowledgments",
      token,
    );
  }

  public async updateSubscriptionStatus(): Promise<void> {
    try {
      return this.client.mutate<typeof subscriptionUpdateApi.POST>(
        "/api/payments/subscriptions/updates",
        undefined,
      );
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);
      throw error;
    }
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await this.auth.currentUser?.getIdToken();

    return token ? { authorization: "Bearer " + token } : {};
  }
}
