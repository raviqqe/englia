import {
  type CreateTRPCProxyClient,
  createTRPCProxyClient,
  httpBatchLink,
} from "@trpc/client";
import { type Auth } from "firebase/auth";
import ky from "ky";
import type { Router } from "@/pages/api/trpc/router";

export class InternalApiClient {
  private readonly trpcClient: CreateTRPCProxyClient<Router>;

  constructor(private readonly auth: Auth) {
    this.trpcClient = createTRPCProxyClient<Router>({
      links: [
        httpBatchLink({
          headers: () => this.getHeaders(),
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

  public async generateExamples(
    word: string,
    context: string | null
  ): Promise<ReadableStream<string>> {
    const response = await ky.get("/api/examples", {
      headers: await this.getHeaders(),
      searchParams: { context: context ?? "", word },
    });

    return new ReadableStream({
      start: async (controller) => {
        if (!response.body) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
        const reader = response.body.getReader();

        for (;;) {
          const result = await reader.read();

          if (result.done) {
            break;
          }

          controller.enqueue(decoder.decode(result.value));
        }

        controller.close();
      },
    });
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await this.auth.currentUser?.getIdToken();

    return token ? { authorization: "Bearer " + token } : {};
  }
}
