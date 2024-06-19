import { authenticationController } from "./authentication-controller.js";
import { currentUserRepository } from "./current-user-repository.js";
import { SubscriptionChecker } from "@dictionary/application/application";

export const subscriptionChecker = new SubscriptionChecker(
  authenticationController,
  currentUserRepository,
);
