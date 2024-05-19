import { authenticationController } from "./authentication-controller.js";
import { currentUserRepository } from "./current-user-repository.js";
import { purchaseController } from "./purchase-controller.js";
import { SubscriptionAvailabilityChecker } from "@/application/subscription-availability-checker.js";

export const subscriptionAvailabilityChecker =
  new SubscriptionAvailabilityChecker(
    authenticationController,
    currentUserRepository,
    purchaseController,
  );
