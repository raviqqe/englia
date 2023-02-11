import {
  CreateTRPCProxyClient,
  createTRPCProxyClient,
  httpBatchLink,
} from "@trpc/client";
import { FirebaseApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import type { Router } from "@/pages/api/trpc/router";

export class InternalApiClient {
  private readonly auth: Auth;
  private readonly trpcClient: CreateTRPCProxyClient<Router>;

  constructor(app: FirebaseApp) {
    this.auth = getAuth(app);
    this.trpcClient = createTRPCProxyClient<Router>({
      links: [
        httpBatchLink({
          url: "/api/trpc",
          headers: async () => {
            const token = await this.auth.currentUser?.getIdToken();

            return token ? { authorization: "Bearer " + token } : {};
          },
        }),
      ],
    });
  }

  public async suggestWords(input: string): Promise<string[]> {
    return this.trpcClient.wordSuggestions.query({ input });
  }

  public async verifySubscription(token: string): Promise<boolean> {
    return this.trpcClient.verifySubscription.mutate({ token });
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    return this.trpcClient.acknowledgeSubscription.mutate({ token });
  }

  public async updateSubscriptionStatus(): Promise<void> {
    return this.trpcClient.updateSubscriptionStatus.mutate();
  }
}
