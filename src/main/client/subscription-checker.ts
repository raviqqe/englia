import { authenticationController } from "./authentication-controller.js";
import { currentUserRepository } from "./current-user-repository.js";
import { SubscriptionChecker } from "@/application/subscription-checker.js";

export const subscriptionChecker = new SubscriptionChecker(
  authenticationController,
  currentUserRepository,
);
