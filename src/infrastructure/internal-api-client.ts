import { toStringStream, toIterable } from "@raviqqe/hidash/stream.js";
import {
  type CreateTRPCProxyClient,
  createTRPCProxyClient,
  httpBatchLink,
} from "@trpc/client";
import { type Auth } from "firebase/auth";
import ky from "ky";
import type { Router } from "@/app/api/trpc/[trpc]/router.js";
import { type Synonym, validateSynonym } from "@/domain.js";
import { type ExampleGenerationOptions } from "@/infrastructure.js";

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
    return this.trpcClient.suggestWords.query(input);
  }

  public async getWordVariants(word: string): Promise<string[]> {
    return this.trpcClient.getWordVariants.query(word);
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

  public async *listSynonyms(
    word: string,
    options: ExampleGenerationOptions
  ): AsyncIterable<Synonym> {
    const response = await ky.get("/api/synonyms", {
      headers: await this.getHeaders(),
      searchParams: { ...options, word },
    });

    if (!response.body) {
      throw new Error("Body is not defined");
    }

    for await (const json of toIterable(toStringStream(response.body))) {
      yield validateSynonym(JSON.parse(json));
    }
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

    for await (const delta of toIterable(toStringStream(response.body))) {
      yield delta;
    }
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await this.auth.currentUser?.getIdToken();

    return token ? { authorization: "Bearer " + token } : {};
  }
}
