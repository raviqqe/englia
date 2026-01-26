export interface Price {
  currency: string;
  value: number;
}

// A purchase controller's implementation can be agnostic about users.
export interface PurchaseController {
  cancelSubscription(): Promise<void>;
  getPrice(): Promise<Price | null>;
  isAvailable(): Promise<boolean>;
  isSubscriptionPurchased(): Promise<boolean>;
  purchaseSubscription(): Promise<void>;
}
