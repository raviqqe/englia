export interface IPrice {
  currency: string;
  value: number;
}

// A purchase controller's implementation can be agnostic about users.
export interface IPurchaseController {
  purchaseSubscription(): Promise<void>;
  cancelSubscription(): Promise<void>;
  getPrice(): Promise<IPrice>;
  isSubscriptionPurchased(): Promise<boolean>;
  isAvailable(): Promise<boolean>;
}
