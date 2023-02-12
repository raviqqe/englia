// A purchase controller's implementation can be agnostic abount users.
export interface IPurchaseController {
  purchaseSubscription(): Promise<void>;
  cancelSubscription(): Promise<void>;
  isSubscriptionPurchased(): Promise<boolean>;
  isAvailable(): Promise<boolean>;
}
