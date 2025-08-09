import { user } from "@dictionary/domain/test";
import { expect, it } from "vitest";
import { SubscriptionChecker } from "./subscription-checker.js";
import {
  authenticationController,
  currentUserRepository,
} from "~/infrastructure/test.js";

for (const testCase of [
  {
    signedIn: false,
    subscribed: false,
    userSubscribed: false,
  },
  {
    signedIn: false,
    subscribed: false,
    userSubscribed: true,
  },
  {
    signedIn: true,
    subscribed: false,
    userSubscribed: false,
  },
  {
    signedIn: true,
    subscribed: true,
    userSubscribed: true,
  },
]) {
  it(`checks if subscription is enabled: ${JSON.stringify(
    testCase,
  )}`, async () => {
    authenticationController.isSignedIn.mockResolvedValue(testCase.signedIn);
    currentUserRepository.find.mockResolvedValue({
      ...user,
      subscribed: testCase.userSubscribed,
    });

    expect(
      await new SubscriptionChecker(
        authenticationController,
        currentUserRepository,
      ).check(),
    ).toEqual(testCase.subscribed);
  });
}
