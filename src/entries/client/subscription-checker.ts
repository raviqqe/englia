import { authenticationController } from "./authentication-controller";
import { currentUserRepository } from "./current-user-repository";
import { SubscriptionChecker } from "@/application/subscription-checker";

export const subscriptionChecker = new SubscriptionChecker(
  authenticationController,
  currentUserRepository
);
