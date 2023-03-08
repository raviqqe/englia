import { SubscriptionAvailabilityChecker } from "@/application/subscription-availability-checker";
import { authenticationController } from "./authentication-controller";
import { currentUserRepository } from "./current-user-repository";
import { purchaseController } from "./purchase-controller";

export const subscriptionAvailabilityChecker =
  new SubscriptionAvailabilityChecker(
    authenticationController,
    currentUserRepository,
    purchaseController
  );
