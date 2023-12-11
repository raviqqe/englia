import { Cache } from "../cache.js";

export class CloudflareKvCache<T> extends Cache<T> {
  private readonly headers: Record<string, string>;

  constructor(
    private readonly accountId: string,
    private readonly namespaceId: string,
    apitoken: string,
  ) {
    super();

    this.headers = {
      authorization: `Bearer ${process.env.CLOUDFLARE_KV_API_TOKEN}`,
    };
  }

  public async get(key: string): Promise<T | undefined> {
    return (await fetch(this.buildUrl(key))).json();
  }

  public async set(key: string, value: T): Promise<void> {
    await fetch(this.buildUrl(key), {
      body: JSON.stringify(value),
      headers: {
        ...this.headers,
        "content-type": "application/json",
      },
      method: "put",
    });
  }

  private buildUrl(key: string): string {
    return `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/storage/kv/namespaces/${this.namespaceId}/values/${key}`;
  }
}
