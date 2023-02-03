import { IErrorReporter } from "./error-reporter";
import { IPurchaseController } from "./purchase-controller";
import configuration from "@/configuration.json";

// https://github.com/WICG/digital-goods/blob/main/explainer.md#api-v20
declare global {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  interface Window {
    getDigitalGoodsService?: (url: string) => Promise<IDigitalGoodsService>;
  }

  interface IDigitalGoodsService {
    getDetails(itemIds: string[]): Promise<IDigitalGoodsItem[]>;
    listPurchases(): Promise<IDigitalGoodsPurchase[]>;
  }

  interface IDigitalGoodsItem {
    itemId: string;
    itemType?: "product" | "subscription";
    title: string;
    description?: string;
    price: PaymentCurrencyAmount;
  }

  interface IDigitalGoodsPurchase {
    itemId: string;
    purchaseToken: string;
  }
}

export class BrowserPurchaseController implements IPurchaseController {
  constructor(private readonly errorReporter: IErrorReporter) {}

  public async purchaseSubscription(): Promise<void> {
    const service = await this.getService();
    const item = await this.getItem(service);

    const response = await new PaymentRequest(
      [
        {
          data: { sku: item.itemId },
          supportedMethods: "https://play.google.com/billing",
        },
      ],
      undefined as unknown as PaymentDetailsInit
    ).show();

    try {
      // TODO Create ApiClient.
      const { ok } = await fetch(`/api/verify-subscription`, {
        body: JSON.stringify({
          token: (response.details as { purchaseToken: string }).purchaseToken,
        }),
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
        method: "post",
      });

      await response.complete(ok ? "success" : "fail");
    } catch (error) {
      this.errorReporter.report(error as Error);
      await response.complete("fail");
      return;
    }

    // TODO Acknowledge a purchase on backend.
    await fetch("/api/acknowledge-subscription");
  }

  public async isSubscriptionPurchased(): Promise<boolean> {
    const service = await this.getService();
    const item = await this.getItem(service);
    const purchases = await service.listPurchases();

    return purchases.some((purchase) => purchase.itemId === item.itemId);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async isAvailable(): Promise<boolean> {
    return !!window.getDigitalGoodsService;
  }

  private async getItem(
    service: IDigitalGoodsService
  ): Promise<IDigitalGoodsItem> {
    const [item] = await service.getDetails([
      configuration.digitalGoods.googlePlay.subscriptionItemId,
    ]);

    if (!item) {
      throw new Error("Subscription item is not defined");
    }

    return item;
  }

  private getService(): Promise<IDigitalGoodsService> {
    if (!window.getDigitalGoodsService) {
      throw new Error("Digital Goods API is not available");
    }

    return window.getDigitalGoodsService(
      configuration.digitalGoods.googlePlay.serviceUrl
    );
  }
}
