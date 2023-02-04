export interface IPurchaseController {
  purchaseSubscription(): Promise<void>;
  isSubscriptionPurchased(): Promise<boolean>;
  isAvailable(): Promise<boolean>;
}
