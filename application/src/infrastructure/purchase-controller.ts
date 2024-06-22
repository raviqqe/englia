export interface Price {
  currency: string;
  value: number;
}

// A purchase controller's implementation can be agnostic about users.
export interface PurchaseController {
  purchaseSubscription(): Promise<void>;
  cancelSubscription(): Promise<void>;
  getPrice(): Promise<Price>;
  isSubscriptionPurchased(): Promise<boolean>;
  isAvailable(): Promise<boolean>;
}
