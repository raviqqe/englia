import {
  type CreateTRPCProxyClient,
  createTRPCProxyClient,
  httpBatchLink,
} from "@trpc/client";
import { type Auth } from "firebase/auth";
import { query, queryStream } from "onerpc/client.js";
import type * as examplesApi from "@/app/api/examples/route";
import type * as subscriptionAcknowledgementApi from "@/app/api/payments/subscriptions/acknowledgements";
import type * as simpleDefinitionsApi from "@/app/api/simple-definitions/route";
import type * as suggestionsApi from "@/app/api/suggestions/route";
import type * as synonymsApi from "@/app/api/synonyms/route";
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
    return query<typeof simpleDefinitionsApi.GET>(
      "/api/simple-definitions",
      word
    );
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    return this.trpcClient.isPurchaseTokenUsed.query({ token });
  }

  public async suggestWords(word: string): Promise<string[]> {
    return query<typeof suggestionsApi.GET>("/api/suggestions", word);
  }

  public async listWordVariants(word: string): Promise<string[]> {
    return query<typeof variantsApi.GET>("/api/variants", word);
  }

  public async verifySubscription(token: string): Promise<boolean> {
    return this.trpcClient.verifySubscription.mutate({ token });
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    return mutate<typeof acknowledgementApi.POST>({ token });
  }

  public async updateSubscriptionStatus(): Promise<void> {
    return this.trpcClient.updateSubscriptionStatus.mutate();
  }

  public async *listSynonyms(word: string): AsyncIterable<Synonym> {
    yield* queryStream<typeof synonymsApi.GET>("/api/synonyms", word);
  }

  public async *generateExamples(
    word: string,
    options: ExampleGenerationOptions
  ): AsyncIterable<string> {
    yield* queryStream<typeof examplesApi.GET>(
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
