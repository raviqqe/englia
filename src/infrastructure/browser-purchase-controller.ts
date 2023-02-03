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
  public async purchaseSubscription(_userId: string): Promise<void> {
    if (!window.getDigitalGoodsService) {
      throw new Error("Digital Goods API is not available");
    }

    const service = await window.getDigitalGoodsService(
      configuration.digitalGoods.googlePlay.serviceUrl
    );

    const [item] = await service.getDetails([
      configuration.digitalGoods.googlePlay.subscriptionItemId,
    ]);

    if (!item) {
      throw new Error("Subscription item is not defined");
    }

    const response = await new PaymentRequest(
      [
        {
          data: { sku: item.itemId },
          supportedMethods: "https://play.google.com/billing",
        },
      ],
      undefined as unknown as PaymentDetailsInit
    ).show();

    await response.complete();
  }

  public async isSubscriptionPurchased(_userId: string): Promise<boolean> {
    // TODO
    return false;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async isAvailable(): Promise<boolean> {
    return !!window.getDigitalGoodsService;
  }
}
