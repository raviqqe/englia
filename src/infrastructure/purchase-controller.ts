import { IUser } from "@/domain";

export interface IPurchaseController {
  purchaseSubscription(): Promise<void>;
  cancelSubscription(): Promise<void>;
  isSubscriptionPurchased(): Promise<boolean>;
  isSubscriptionPurchasedByUser(user: IUser): Promise<boolean>;
  isAvailable(): Promise<boolean>;
}
