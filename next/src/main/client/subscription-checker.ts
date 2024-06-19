import { SubscriptionChecker } from "@dictionary/application/application";
import { authenticationController } from "./authentication-controller.js";
import { currentUserRepository } from "./current-user-repository.js";

export const subscriptionChecker = new SubscriptionChecker(
  authenticationController,
  currentUserRepository,
);
