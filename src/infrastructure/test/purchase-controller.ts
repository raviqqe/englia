import { IPurchaseController } from "../purchase-controller";
import { Mocked, vi } from "vitest";

export const purchaseController: Mocked<IPurchaseController> = {
  purchaseSubscription: vi.fn(async () => {}),
  cancelSubscription: vi.fn(async () => {}),
  isSubscriptionPurchased: vi.fn(async () => false),
  isAvailable: vi.fn(async () => false),
};
