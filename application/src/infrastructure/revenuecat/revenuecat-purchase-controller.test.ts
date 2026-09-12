import { expect, it, vi } from "vitest";
import { authenticationController } from "../test/authentication-controller.js";
import { RevenuecatPurchaseController } from "./revenuecat-purchase-controller.js";

const sdk = vi.hoisted(() => ({
  loaded: false,
  purchases: {
    configure: vi.fn(),
    getSharedInstance: vi.fn(),
  },
}));

vi.mock("@revenuecat/purchases-js", () => {
  sdk.loaded = true;
  // biome-ignore lint/style/useNamingConvention: External API
  return { Purchases: sdk.purchases };
});

const loadedOnImport = sdk.loaded;

it("loads no SDK on import", () => {
  expect(loadedOnImport).toBe(false);
});

it("checks no subscription without any signed-in user", async () => {
  const controller = new RevenuecatPurchaseController(
    "key",
    authenticationController,
  );

  expect(await controller.isSubscriptionPurchased()).toBe(false);
  expect(sdk.purchases.configure).not.toHaveBeenCalled();
});

it("checks a subscription", async () => {
  authenticationController.getUserId.mockReturnValue("foo");
  sdk.purchases.getSharedInstance.mockReturnValue({
    getCustomerInfo: async () => ({ activeSubscriptions: new Set(["bar"]) }),
  });
  const controller = new RevenuecatPurchaseController(
    "key",
    authenticationController,
  );

  expect(await controller.isSubscriptionPurchased()).toBe(true);
  expect(sdk.purchases.configure).toHaveBeenCalledWith({
    apiKey: "key",
    appUserId: "foo",
  });
});

it("configures purchases once for the same user", async () => {
  authenticationController.getUserId.mockReturnValue("foo");
  sdk.purchases.getSharedInstance.mockReturnValue({
    getCustomerInfo: async () => ({ activeSubscriptions: new Set() }),
  });
  const controller = new RevenuecatPurchaseController(
    "key",
    authenticationController,
  );

  await controller.isSubscriptionPurchased();
  await controller.isSubscriptionPurchased();

  expect(sdk.purchases.configure).toHaveBeenCalledOnce();
});

it("configures purchases again for another user", async () => {
  sdk.purchases.getSharedInstance.mockReturnValue({
    getCustomerInfo: async () => ({ activeSubscriptions: new Set() }),
  });
  const controller = new RevenuecatPurchaseController(
    "key",
    authenticationController,
  );

  authenticationController.getUserId.mockReturnValue("foo");
  await controller.isSubscriptionPurchased();
  authenticationController.getUserId.mockReturnValue("bar");
  await controller.isSubscriptionPurchased();

  expect(sdk.purchases.configure).toHaveBeenCalledTimes(2);
  expect(sdk.purchases.configure).toHaveBeenLastCalledWith({
    apiKey: "key",
    appUserId: "bar",
  });
});
