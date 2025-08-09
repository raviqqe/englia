import { user } from "@dictionary/domain/test";
import { expect, it } from "vitest";
import { SubscriptionAvailabilityChecker } from "./subscription-availability-checker.js";
import {
  authenticationController,
  currentUserRepository,
  purchaseController,
} from "~/infrastructure/test.js";

const token = "foo";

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
    available: false,
    signedIn: true,
    subscriptionAvailable: true,
    subscriptionPurchased: true,
    user: { ...user, googlePlayPurchaseToken: token, subscribed: false },
  },
  {
    available: false,
    signedIn: true,
    subscriptionAvailable: true,
    subscriptionPurchased: true,
    user: { ...user, googlePlayPurchaseToken: token, subscribed: true },
  },
]) {
  it(`checks if subscription is available: ${JSON.stringify(
    testCase,
  )}`, async () => {
    authenticationController.isSignedIn.mockResolvedValue(testCase.signedIn);
    currentUserRepository.find.mockResolvedValue(testCase.user);
    purchaseController.isAvailable.mockResolvedValue(
      testCase.subscriptionAvailable,
    );
    purchaseController.isSubscriptionPurchased.mockResolvedValue(
      testCase.subscriptionPurchased,
    );

    expect(
      await new SubscriptionAvailabilityChecker(
        authenticationController,
        currentUserRepository,
        purchaseController,
      ).check(),
    ).toEqual(testCase.available);
  });
}
