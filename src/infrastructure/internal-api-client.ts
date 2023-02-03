import ky from "ky";

export class InternalApiClient {
  public async verifySubscription(token: string): Promise<boolean> {
    return (await this.post("/api/verify-subscription", { token })) as boolean;
  }

  public async acknowlegeSubscription(): Promise<void> {
    await this.post("/api/acknowledge-subscription", {});
  }

  private async post(path: string, body: unknown): Promise<unknown> {
    return ky.post(path, { json: body }).json();
  }
}
