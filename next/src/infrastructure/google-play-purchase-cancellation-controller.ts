import { type PurchaseCancellationController } from "./purchase-cancellation-controller.js";

const baseUrl = "https://play.google.com/store/account/subscriptions";

export class GooglePlayPurchaseCancellationController
  implements PurchaseCancellationController
{
  constructor(
    private readonly packageName: string,
    private readonly itemId: string,
  ) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  public async cancel(): Promise<void> {
    window.open(
      baseUrl +
        "?" +
        new URLSearchParams({
          package: this.packageName,
          sku: this.itemId,
        }).toString(),
      "_blank",
    );
  }
}
