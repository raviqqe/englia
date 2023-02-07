import { IPurchaseController } from "../purchase-controller";
import { vi } from "vitest";

export const purcahseController: IPurchaseController = {
  purchaseSubscription: vi.fn(async () => {}),
  cancelSubscription: vi.fn(async () => {}),
  isSubscriptionPurchased: vi.fn(async () => false),
  isAvailable: vi.fn(async () => false),
};
