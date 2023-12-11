import { parse, array, literal, object, unknown } from "valibot";
import { Cache } from "../cache.js";
import { type DeletableCache } from "../deletable-cache.js";

const errorBody = object({
  errors: array(unknown()),
  success: literal(false),
});

export class CloudflareKvCache<T> extends Cache<T> implements DeletableCache {
  private readonly headers: Record<string, string>;

  constructor(
    private readonly accountId: string,
    apiToken: string,
    private readonly namespaceId: string,
    private readonly namespace: string[],
  ) {
    super();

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

    try {
      parse(errorBody, body);
      return undefined;
    } catch (_) {
      return body as T;
    }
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
    key = [...this.namespace, key].join(":");

    return `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/storage/kv/namespaces/${this.namespaceId}/values/${key}`;
  }
}
