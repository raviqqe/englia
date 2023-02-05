import { IPurcahseCancellationController } from "./purchase-cancellation-controller";

const baseUrl = "https://play.google.com/store/account/subscriptions";

export class GooglePlayPurcahseCancellationController
  implements IPurcahseCancellationController
{
  constructor(
    private readonly packageName: string,
    private readonly itemId: string
  ) {}

  public async cancel(): Promise<void> {
    window.open(
      baseUrl +
        "?" +
        new URLSearchParams({
          sku: this.itemId,
          package: this.packageName,
        }).toString(),
      "_blank"
    );
  }
}
