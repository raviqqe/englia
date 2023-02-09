import { Mocked, vi } from "vitest";
import { IPurchaseController } from "../purchase-controller";
import { IUser } from "@/domain";

export const purchaseController: Mocked<IPurchaseController> = {
  cancelSubscription: vi.fn(async () => {}),
  isAvailable: vi.fn(async () => false),
  isSubscriptionPurchased: vi.fn(async () => false),
  isSubscriptionPurchasedByUser: vi.fn(async (_: IUser) => false),
  purchaseSubscription: vi.fn(async () => {}),
};
