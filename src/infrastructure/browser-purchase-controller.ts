import { z } from "zod";
import { type IErrorReporter } from "./error-reporter";
import { type InternalApiClient } from "./internal-api-client";
import { type IPurchaseCancellationController } from "./purchase-cancellation-controller";
import { type IPrice, type IPurchaseController } from "./purchase-controller";

const responseDetailsType = z.object({
  purchaseToken: z.string(),
});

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
    price: { currency: string; value: number };
  }

  interface IDigitalGoodsPurchase {
    itemId: string;
    purchaseToken: string;
  }
}

export class BrowserPurchaseController implements IPurchaseController {
  constructor(
    private readonly serviceUrl: string,
    private readonly itemId: string,
    private readonly internalApiClient: InternalApiClient,
    private readonly purchaseCancellationController: IPurchaseCancellationController,
    private readonly errorReporter: IErrorReporter
  ) {}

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
        undefined as unknown as PaymentDetailsInit
      ).show();
    } catch (error) {
      await this.errorReporter.report(error);
      return;
    }

    let token: string;

    try {
      token = responseDetailsType.parse(response.details).purchaseToken;
      const verified = await this.internalApiClient.verifySubscription(token);

      await response.complete(verified ? "success" : "fail");
    } catch (error) {
      await this.errorReporter.report(error, {
        item,
        purchaseResponse: response.details,
      });
      await response.complete("fail");
      return;
    }

    await this.internalApiClient.acknowledgeSubscription(token);
  }

  public async cancelSubscription(): Promise<void> {
    await this.purchaseCancellationController.cancel();
  }

  public async getPrice(): Promise<IPrice> {
    const item = await this.getItem(await this.getService());

    return item.price;
  }

  public async isSubscriptionPurchased(): Promise<boolean> {
    const purchase = await this.getPurchase();

    return (
      !!purchase &&
      this.internalApiClient.isPurchaseTokenUsed(purchase.purchaseToken)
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

  private async getPurchase(): Promise<IDigitalGoodsPurchase | null> {
    const service = await this.getService();
    const item = await this.getItem(service);
    const purchases = await service.listPurchases();

    return (
      purchases.find((purchase) => purchase.itemId === item.itemId) ?? null
    );
  }

  private async getItem(
    service: IDigitalGoodsService
  ): Promise<IDigitalGoodsItem> {
    const [item] = await service.getDetails([this.itemId]);

    if (!item) {
      throw new Error("Subscription item is not defined");
    }

    return item;
  }

  private getService(): Promise<IDigitalGoodsService> {
    if (!window.getDigitalGoodsService) {
      throw new Error("Digital Goods API is not available");
    }

    return window.getDigitalGoodsService(this.serviceUrl);
  }
}
