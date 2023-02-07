import {
  authenticationController,
  currentUserRepository,
} from "@/infrastructure/test";
import { it, expect } from "vitest";
import { SubscriptionChecker } from "./subscription-checker";

for (const testCase of [
  { signedIn: false, userSubscribed: false, subscribed: false },
  { signedIn: false, userSubscribed: true, subscribed: false },
  { signedIn: true, userSubscribed: false, subscribed: false },
  { signedIn: true, userSubscribed: true, subscribed: true },
]) {
  it(`checks if subscription is enabled: ${JSON.stringify(
    testCase
  )}`, async () => {
    authenticationController.isSignedIn.mockResolvedValue(testCase.signedIn);
    currentUserRepository.get.mockResolvedValue({
      subscribed: testCase.userSubscribed,
    });

    expect(
      await new SubscriptionChecker(
        authenticationController,
        currentUserRepository
      ).check()
    ).toEqual(testCase.subscribed);
  });
}
