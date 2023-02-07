import {
  authenticationController,
  currentUserRepository,
  purchaseController,
} from "@/infrastructure/test";
import { it, expect } from "vitest";
import { SubscriptionAvailabilityChecker } from "./subscription-availability-checker";

for (const testCase of [
  {
    signedIn: false,
    userSubscribed: false,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    available: false,
  },
  {
    signedIn: true,
    userSubscribed: false,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    available: false,
  },
  {
    signedIn: true,
    userSubscribed: true,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    available: false,
  },
  {
    signedIn: true,
    userSubscribed: false,
    subscriptionAvailable: true,
    subscriptionPurchased: false,
    available: true,
  },
  {
    signedIn: true,
    userSubscribed: false,
    subscriptionAvailable: true,
    subscriptionPurchased: true,
    available: false,
  },
]) {
  it(`checks if subscription is available: ${JSON.stringify(
    testCase
  )}`, async () => {
    authenticationController.isSignedIn.mockResolvedValue(testCase.signedIn);
    currentUserRepository.get.mockResolvedValue({
      subscribed: testCase.userSubscribed,
    });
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
