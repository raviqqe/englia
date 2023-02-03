export interface IPurchaseController {
  purchaseSubscription(userId: string): Promise<void>;
  isSubscriptionPurchased(userId: string): Promise<boolean>;
}
