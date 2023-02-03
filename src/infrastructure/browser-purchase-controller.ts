import { IPurchaseController } from "./purchase-controller";

declare global {
  interface IDigitalGoodsService {}

  // eslint-disable-next-line @typescript-eslint/naming-convention
  interface Window {
    getDigitalGoodsService: (url: string) => Promise<IDigitalGoodsService>;
  }
}

export class BrowserPurchaseController implements IPurchaseController {
  public async purchaseSubscription(_userId: string): Promise<void> {
    const service = await window.getDigitalGoodsService(
      "https://play.google.com/billing"
    );
  }

  public async isSubscriptionPurchased(_userId: string): Promise<boolean> {
    // TODO
    return false;
  }

  public async isAvailable(): Promise<boolean> {
    return "getDigitalGoodsService" in window;
  }
}
