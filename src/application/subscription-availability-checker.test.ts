import { it, expect } from "vitest";
import { SubscriptionAvailabilityChecker } from "./subscription-availability-checker";
import {
  authenticationController,
  currentUserRepository,
  purchaseController,
} from "@/infrastructure/test";

for (const testCase of [
  {
    available: false,
    signedIn: false,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    userSubscribed: false,
  },
  {
    available: false,
    signedIn: true,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    userSubscribed: false,
  },
  {
    available: false,
    signedIn: true,
    subscriptionAvailable: false,
    subscriptionPurchased: false,
    userSubscribed: true,
  },
  {
    available: true,
    signedIn: true,
    subscriptionAvailable: true,
    subscriptionPurchased: false,
    userSubscribed: false,
  },
  // TODO Fix this by supporting a re-subscription flow.
  // {
  //   available: false,
  //   signedIn: true,
  //   subscriptionAvailable: true,
  //   subscriptionPurchased: true,
  //   userSubscribed: false,
  // },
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
