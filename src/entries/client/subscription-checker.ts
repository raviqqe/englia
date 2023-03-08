import { SubscriptionChecker } from "@/application/subscription-checker";
import { authenticationController } from "./authentication-controller";
import { currentUserRepository } from "./current-user-repository";

export const subscriptionChecker = new SubscriptionChecker(
  authenticationController,
  currentUserRepository
);
