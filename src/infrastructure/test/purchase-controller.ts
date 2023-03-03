import { type Mocked, vi } from "vitest";
import { type IPurchaseController } from "../purchase-controller.js";

export const purchaseController: Mocked<IPurchaseController> = {
  cancelSubscription: vi.fn(async () => {}),
  getPrice: vi.fn(async () => ({ currency: "usd", value: 0 })),
  isAvailable: vi.fn(async () => false),
  isSubscriptionPurchased: vi.fn(async () => false),
  purchaseSubscription: vi.fn(async () => {}),
};
