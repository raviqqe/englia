import { array, is, literal, object, string, tuple } from "valibot";
import { Cache } from "../cache.js";
import type { DeletableCache } from "../deletable-cache.js";
import { buildKey } from "../redis/utility.js";

const errorBodyType = object({
  errors: array(object({ message: string() })),
  success: literal(false),
});

const notFoundBodyType = object({
  errors: tuple([object({ code: literal(10009) })]),
  success: literal(false),
});

export class CloudflareKvCache<T> extends Cache<T> implements DeletableCache {
  private readonly headers: Record<string, string>;
  private readonly accountId: string;
  private readonly namespaceId: string;
  private readonly namespace: string[];

  constructor(
    accountId: string,
    apiToken: string,
    namespaceId: string,
    namespace: string[],
  ) {
    super();

    this.accountId = accountId;
    this.namespaceId = namespaceId;
    this.namespace = namespace;
    this.headers = {
      authorization: `Bearer ${apiToken}`,
      // eslint-disable-next-line @typescript-eslint/naming-convention
      "content-type": "application/json",
    };
  }

  public async get(key: string): Promise<T | undefined> {
    const body = (await (
      await fetch(this.buildUrl(key), { headers: this.headers })
    ).json()) as unknown;

    if (is(notFoundBodyType, body)) {
      return undefined;
    } else if (is(errorBodyType, body)) {
      throw new Error(body.errors[0]?.message, { cause: body });
    }

    return body as T;
  }

  public async set(key: string, value: T): Promise<void> {
    await fetch(this.buildUrl(key), {
      body: JSON.stringify(value),
      headers: this.headers,
      method: "put",
    });
  }

  public async delete(key: string): Promise<void> {
    await fetch(this.buildUrl(key), {
      headers: this.headers,
      method: "delete",
    });
  }

  private buildUrl(key: string): string {
    key = buildKey(this.namespace, key);

    return `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/storage/kv/namespaces/${this.namespaceId}/values/${key}`;
  }
}
