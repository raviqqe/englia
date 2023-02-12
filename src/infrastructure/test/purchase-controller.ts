import { Mocked, vi } from "vitest";
import { IPurchaseController } from "../purchase-controller";

export const purchaseController: Mocked<IPurchaseController> = {
  cancelSubscription: vi.fn(async () => {}),
  isAvailable: vi.fn(async () => false),
  isSubscriptionPurchased: vi.fn(async () => false),
  purchaseSubscription: vi.fn(async () => {}),
};
