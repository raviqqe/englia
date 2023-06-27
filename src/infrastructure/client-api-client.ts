import { type Auth } from "firebase/auth";
import { Client } from "onerpc/client";
import type * as existenceApi from "@/app/api/definitions/existence/route.js";
import type * as simpleDefinitionApi from "@/app/api/definitions/simple/v2/route.js";
import type * as descriptionApi from "@/app/api/descriptions/route.js";
import type * as exampleApi from "@/app/api/examples/route.js";
import type * as partOfSpeechApi from "@/app/api/parts-of-speech/route.js";
import type * as purchaseTokenApi from "@/app/api/payments/purchase-tokens/route.js";
import type * as subscriptionAcknowledgmentApi from "@/app/api/payments/subscriptions/acknowledgments/route.js";
import type * as subscriptionUpdateApi from "@/app/api/payments/subscriptions/updates/route.js";
import type * as subscriptionVerificationApi from "@/app/api/payments/subscriptions/verifications/route.js";
import type * as suggestionApi from "@/app/api/suggestions/route.js";
import type * as synonymApi from "@/app/api/synonyms/route.js";
import type * as variantApi from "@/app/api/variants/route.js";
import { type ExampleOptions } from "@/application/example-lister.js";
import { type Synonym, type SimpleWordDefinition } from "@/domain.js";
import { baseUrl } from "@/environment.js";

export class ClientApiClient {
  private readonly publicClient: Client = new Client(async () => ({
    baseUrl,
  }));
  private readonly authorizedClient: Client = new Client(async () => ({
    headers: await this.getHeaders(),
  }));

  constructor(private readonly auth: Auth) {}

  public async findSimpleWordDefinition(
    word: string
  ): Promise<SimpleWordDefinition> {
    return this.publicClient.query<typeof simpleDefinitionApi.GET>(
      "/api/definitions/simple/v2",
      word
    );
  }

  public async checkWordDefinitionExistence(word: string): Promise<boolean> {
    return this.publicClient.query<typeof existenceApi.GET>(
      "/api/definitions/existence",
      word
    );
  }

  public async suggestWords(word: string): Promise<string[]> {
    return this.publicClient.query<typeof suggestionApi.GET>(
      "/api/suggestions",
      word
    );
  }

  public async listPartsOfSpeech(word: string): Promise<string[]> {
    return this.publicClient.query<typeof partOfSpeechApi.GET>(
      "/api/parts-of-speech",
      word
    );
  }

  public async listDescriptions(
    word: string,
    options: { partOfSpeech?: string } = {}
  ): Promise<string[]> {
    return this.publicClient.query<typeof descriptionApi.GET>(
      "/api/descriptions",
      {
        ...options,
        word,
      }
    );
  }

  public async listWordVariants(word: string): Promise<string[]> {
    return this.publicClient.query<typeof variantApi.GET>(
      "/api/variants",
      word
    );
  }

  public async *listSynonyms(word: string): AsyncIterable<Synonym> {
    yield* this.publicClient.queryStream<typeof synonymApi.GET>(
      "/api/synonyms",
      word
    );
  }

  public async *listExamples(
    word: string,
    options: ExampleOptions
  ): AsyncIterable<string> {
    yield* this.publicClient.queryStream<typeof exampleApi.GET>(
      "/api/examples",
      {
        word,
        ...options,
      }
    );
  }

  public async isPurchaseTokenUsed(token: string): Promise<boolean> {
    return (
      await this.authorizedClient.query<typeof purchaseTokenApi.GET>(
        "/api/payments/purchase-tokens",
        token
      )
    ).used;
  }

  public async verifySubscription(token: string): Promise<boolean> {
    return this.authorizedClient.mutate<
      typeof subscriptionVerificationApi.POST
    >("/api/payments/subscriptions/verifications", token);
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    return this.authorizedClient.mutate<
      typeof subscriptionAcknowledgmentApi.POST
    >("/api/payments/subscriptions/acknowledgments", token);
  }

  public async updateSubscriptionStatus(): Promise<void> {
    return this.authorizedClient.mutate<typeof subscriptionUpdateApi.POST>(
      "/api/payments/subscriptions/updates",
      undefined
    );
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const token = await this.auth.currentUser?.getIdToken();

    return token ? { authorization: "Bearer " + token } : {};
  }
}
