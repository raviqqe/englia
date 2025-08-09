import { type Mocked, vi } from "vitest";
import type { PurchaseController } from "../purchase-controller.js";

export const purchaseController: Mocked<PurchaseController> = {
  cancelSubscription: vi.fn(async () => {}),
  getPrice: vi.fn(async () => ({ currency: "usd", value: 0 })),
  isAvailable: vi.fn(async (): Promise<boolean> => false),
  isSubscriptionPurchased: vi.fn(async (): Promise<boolean> => false),
  purchaseSubscription: vi.fn(async () => {}),
};
