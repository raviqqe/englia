import { authenticationController } from "./authentication-controller.js";
import { currentUserRepository } from "./current-user-repository.js";
import { purchaseController } from "./purchase-controller.js";
import { SubscriptionAvailabilityChecker } from "@dictionary/application/application";

export const subscriptionAvailabilityChecker =
  new SubscriptionAvailabilityChecker(
    authenticationController,
    currentUserRepository,
    purchaseController,
  );
