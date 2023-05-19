import { toStringStream, toIterable } from "@raviqqe/hidash/stream.js";
import {
  type CreateTRPCProxyClient,
  createTRPCProxyClient,
  httpBatchLink,
} from "@trpc/client";
import { type Auth } from "firebase/auth";
import ky from "ky";
import type { Router } from "@/app/api/trpc/[trpc]/router";
import {
  type Synonym,
  deserializeSynonyms,
  type SimpleWordDefinition,
} from "@/domain";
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
    return this.trpcClient.findSimpleWordDefinition.query(word);
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    return this.trpcClient.isPurchaseTokenUsed.query({ token });
  }

  public async suggestWords(input: string): Promise<string[]> {
    return this.trpcClient.suggestWords.query(input);
  }

  public async listWordVariants(word: string): Promise<string[]> {
    return this.trpcClient.listWordVariants.query(word);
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

  public async *listSynonyms(word: string): AsyncIterable<Synonym> {
    const response = await ky.get(`/api/synonyms/${encodeURIComponent(word)}`, {
      headers: await this.getHeaders(),
    });

    if (!response.body) {
      throw new Error("Body is not defined");
    }

    yield* deserializeSynonyms(response.body);
  }

  public async *generateExamples(
    word: string,
    options: ExampleGenerationOptions
  ): AsyncIterable<string> {
    const response = await ky.get("/api/examples", {
      headers: await this.getHeaders(),
      searchParams: { ...options, word },
    });

    if (!response.body) {
      throw new Error("Body is not defined");
    }

    yield* toIterable(toStringStream(response.body));
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await this.auth.currentUser?.getIdToken();

    return token ? { authorization: "Bearer " + token } : {};
  }
}
