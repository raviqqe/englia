import { it, expect, beforeEach } from "vitest";
import { SubscriptionAvailabilityChecker } from "./subscription-availability-checker";
import { user } from "@/domain/test";
import {
  authenticationController,
  currentUserRepository,
  purchaseController,
} from "@/infrastructure/test";

const token = "foo";

beforeEach(() => {
  purchaseController.isSubscriptionPurchasedByUser.mockImplementation(
    async (user) => user.googlePlayPurchaseToken === token
  );
});

for (const testCase of [
  {
    available: false,
    signedIn: false,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    user: { ...user, subscribed: false },
  },
  {
    available: false,
    signedIn: true,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    user: { ...user, subscribed: false },
  },
  {
    available: false,
    signedIn: true,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    user: { ...user, subscribed: true },
  },
  {
    available: true,
    signedIn: true,
    subscriptionAvailable: true,
    subscriptionPurchased: false,
    user: { ...user, subscribed: false },
  },
  {
    available: false,
    signedIn: true,
    subscriptionAvailable: true,
    subscriptionPurchased: true,
    user: { ...user, subscribed: false },
  },
  {
    available: true,
    signedIn: true,
    subscriptionAvailable: true,
    subscriptionPurchased: true,
    user: { ...user, subscribed: false, googlePlayPurchaseToken: token },
  },
  {
    available: false,
    signedIn: false,
    subscriptionAvailable: true,
    subscriptionPurchased: true,
    user: { ...user, subscribed: true, googlePlayPurchaseToken: token },
  },
]) {
  it(`checks if subscription is available: ${JSON.stringify(
    testCase
  )}`, async () => {
    authenticationController.isSignedIn.mockResolvedValue(testCase.signedIn);
    currentUserRepository.get.mockResolvedValue(testCase.user);
    purchaseController.isAvailable.mockResolvedValue(
      testCase.subscriptionAvailable
    );
    purchaseController.isSubscriptionPurchased.mockResolvedValue(
      testCase.subscriptionPurchased
    );

    expect(
      await new SubscriptionAvailabilityChecker(
        authenticationController,
        currentUserRepository,
        purchaseController
      ).check()
    ).toEqual(testCase.available);
  });
}
