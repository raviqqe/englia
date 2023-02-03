import { IPurchaseController } from "./purchase-controller";

export class BrowserPurchaseController implements IPurchaseController {
  public async purchaseSubscription(_userId: string): Promise<void> {
    // TODO
  }

  public async isSubscriptionPurchased(_userId: string): Promise<boolean> {
    // TODO
    return false;
  }
}
