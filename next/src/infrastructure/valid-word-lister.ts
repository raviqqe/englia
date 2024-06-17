export class ValidWordLister {
  constructor(
    private readonly accountId: string,
    private readonly namespaceId: string,
    private readonly token: string,
  ) {}

  public async list(): Promise<string[]> {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/storage/kv/namespaces/${this.namespaceId}/keys`,
      {
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${this.token}`,
        },
      },
    );
    const body = await response.json();

    return body;
  }
}
