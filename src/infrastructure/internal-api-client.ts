import {
  type CreateTRPCProxyClient,
  createTRPCProxyClient,
  httpBatchLink,
} from "@trpc/client";
import { type Auth } from "firebase/auth";
import { query, queryStream, mutate } from "onerpc/client.js";
import type * as exampleApi from "@/app/api/examples/route";
import type * as purchaseTokenApi from "@/app/api/payments/purchase-tokens/route";
import type * as subscriptionVerificationApi from "@/app/api/payments/subscriptions/verifications/route";
import type * as subscriptionAcknowledgmentApi from "@/app/api/payments/subscriptions/acknowledgments/route";
import type * as simpleDefinitionApi from "@/app/api/simple-definitions/route";
import type * as suggestionApi from "@/app/api/suggestions/route";
import type * as synonymApi from "@/app/api/synonyms/route";
import type { Router } from "@/app/api/trpc/[trpc]/router";
import type * as variantsApi from "@/app/api/variants/route";
import { type Synonym, type SimpleWordDefinition } from "@/domain";
import { type ExampleGenerationOptions } from "@/infrastructure";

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

  public async findSimpleWordDefinition(
    word: string
  ): Promise<SimpleWordDefinition> {
    return query<typeof simpleDefinitionApi.GET>(
      "/api/simple-definitions",
      word
    );
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    return (
      await query<typeof purchaseTokenApi.GET>(
        "/api/payments/purchase-tokens",
        token,
        { headers: await this.getHeaders() }
      )
    ).used;
  }

  public async suggestWords(word: string): Promise<string[]> {
    return query<typeof suggestionApi.GET>("/api/suggestions", word);
  }

  public async listWordVariants(word: string): Promise<string[]> {
    return query<typeof variantsApi.GET>("/api/variants", word);
  }

  public async verifySubscription(token: string): Promise<boolean> {
    return mutate<typeof subscriptionVerificationApi.POST>(
      "/api/payments/subscriptions/verifications",
      token,
      {
        headers: await this.getHeaders(),
      }
    );
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    return mutate<typeof subscriptionAcknowledgmentApi.POST>(
      "/api/payments/subscriptions/acknowledgments",
      token,
      { headers: await this.getHeaders() }
    );
  }

  public async updateSubscriptionStatus(): Promise<void> {
    return this.trpcClient.updateSubscriptionStatus.mutate();
  }

  public async *listSynonyms(word: string): AsyncIterable<Synonym> {
    yield* queryStream<typeof synonymApi.GET>("/api/synonyms", word);
  }

  public async *generateExamples(
    word: string,
    options: ExampleGenerationOptions
  ): AsyncIterable<string> {
    yield* queryStream<typeof exampleApi.GET>(
      "/api/examples",
      { word, ...options },
      { headers: await this.getHeaders() }
    );
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await this.auth.currentUser?.getIdToken();

    return token ? { authorization: "Bearer " + token } : {};
  }
}
