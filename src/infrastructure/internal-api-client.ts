import {
  type CreateTRPCProxyClient,
  createTRPCProxyClient,
  httpBatchLink,
} from "@trpc/client";
import { type Auth } from "firebase/auth";
import type { Router } from "@/pages/api/trpc/router";
import { SimpleWordDefinition } from "@/domain";

export class InternalApiClient {
  private readonly trpcClient: CreateTRPCProxyClient<Router>;

  constructor(private readonly auth: Auth) {
    this.trpcClient = createTRPCProxyClient<Router>({
      links: [
        httpBatchLink({
          headers: async () => {
            const token = await this.auth.currentUser?.getIdToken();

            return token ? { authorization: "Bearer " + token } : {};
          },
          url: "/api/trpc",
        }),
      ],
    });
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    return this.trpcClient.isPurchaseTokenUsed.query({ token });
  }

  public async suggestWords(input: string): Promise<string[]> {
    return this.trpcClient.suggestWords.query({ input });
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

  public async sampleWord(): Promise<string> {
    return this.trpcClient.sampleWord.query();
  }

  public async defineWord(
    input: string
  ): Promise<SimpleWordDefinition> {
    return this.trpcClient.defineWord.query(input);
  }
}
