import { object, parse, string } from "valibot";
import type { ErrorReporter } from "./error-reporter.js";
import type { PaymentApiClient } from "./payment-api-client.js";
import type { PurchaseCancellationController } from "./purchase-cancellation-controller.js";
import type { Price, PurchaseController } from "./purchase-controller.js";

const responseDetailsType = object({
  purchaseToken: string(),
});

// https://github.com/WICG/digital-goods/blob/main/explainer.md#api-v20
declare global {
  interface DigitalGoodsItem {
    description?: string;
    itemId: string;
    itemType?: "product" | "subscription";
    price: { currency: string; value: number };
    title: string;
  }

  interface DigitalGoodsPurchase {
    itemId: string;
    purchaseToken: string;
  }

  interface DigitalGoodsService {
    getDetails(itemIds: string[]): Promise<DigitalGoodsItem[]>;
    listPurchases(): Promise<DigitalGoodsPurchase[]>;
  }

  interface Window {
    getDigitalGoodsService?: (url: string) => Promise<DigitalGoodsService>;
  }
}

export class BrowserPurchaseController implements PurchaseController {
  private readonly serviceUrl: string;
  private readonly itemId: string;
  private readonly paymentApiClient: PaymentApiClient;
  private readonly purchaseCancellationController: PurchaseCancellationController;
  private readonly errorReporter: ErrorReporter;

  public constructor(
    serviceUrl: string,
    itemId: string,
    paymentApiClient: PaymentApiClient,
    purchaseCancellationController: PurchaseCancellationController,
    errorReporter: ErrorReporter,
  ) {
    this.serviceUrl = serviceUrl;
    this.itemId = itemId;
    this.paymentApiClient = paymentApiClient;
    this.purchaseCancellationController = purchaseCancellationController;
    this.errorReporter = errorReporter;
  }

  public async purchaseSubscription(): Promise<void> {
    const service = await this.getService();
    const item = await this.getItem(service);
    let response: PaymentResponse;

    try {
      response = await new PaymentRequest(
        [
          {
            data: { sku: item.itemId },
            supportedMethods: this.serviceUrl,
          },
        ],
        undefined as unknown as PaymentDetailsInit,
      ).show();
    } catch (error) {
      await this.errorReporter.report(error);
      return;
    }

    let token: string;

    try {
      token = parse(responseDetailsType, response.details).purchaseToken;
      const verified = await this.paymentApiClient.verifySubscription(token);

      await response.complete(verified ? "success" : "fail");
    } catch (error) {
      await this.errorReporter.report(error, {
        item,
        purchaseResponse: response.details,
      });
      await response.complete("fail");
      return;
    }

    await this.paymentApiClient.acknowledgeSubscription(token);
  }

  public async cancelSubscription(): Promise<void> {
    await this.purchaseCancellationController.cancel();
  }

  public async getPrice(): Promise<Price> {
    const item = await this.getItem(await this.getService());

    return item.price;
  }

  public async isSubscriptionPurchased(): Promise<boolean> {
    const purchase = await this.getPurchase();

    return (
      !!purchase &&
      this.paymentApiClient.isPurchaseTokenUsed(purchase.purchaseToken)
    );
  }

  public async isAvailable(): Promise<boolean> {
    if (!window.getDigitalGoodsService) {
      return false;
    }

    try {
      await this.getService();

      return true;
    } catch (error) {
      await this.errorReporter.report(error);

      return false;
    }
  }

  private async getPurchase(): Promise<DigitalGoodsPurchase | null> {
    const service = await this.getService();
    const item = await this.getItem(service);
    const purchases = await service.listPurchases();

    return (
      purchases.find((purchase) => purchase.itemId === item.itemId) ?? null
    );
  }

  private async getItem(
    service: DigitalGoodsService,
  ): Promise<DigitalGoodsItem> {
    const [item] = await service.getDetails([this.itemId]);

    if (!item) {
      throw new Error("Subscription item is not defined");
    }

    return item;
  }

  private getService(): Promise<DigitalGoodsService> {
    if (!window.getDigitalGoodsService) {
      throw new Error("Digital Goods API is not available");
    }

    return window.getDigitalGoodsService(this.serviceUrl);
  }
}
