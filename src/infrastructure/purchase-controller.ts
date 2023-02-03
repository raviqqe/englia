export interface IPurchaseController {
  purchaseSubscription(userId: string): Promise<void>;
  isSubscriptionPurchased(userId: string): Promise<boolean>;
  isAvailable(userId: string): Promise<boolean>;
}
