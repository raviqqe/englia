import { Mocked, vi } from "vitest";
import { IPurchaseController } from "../purchase-controller";

export const purchaseController: Mocked<IPurchaseController> = {
  cancelSubscription: vi.fn(async () => {}),
  getPrice: vi.fn(async () => ({ currency: "usd", value: 1 })),
  isAvailable: vi.fn(async () => false),
  isSubscriptionPurchased: vi.fn(async () => false),
  purchaseSubscription: vi.fn(async () => {}),
};
