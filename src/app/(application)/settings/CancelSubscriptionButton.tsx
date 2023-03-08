"use client";

import { CancelButton } from "@/app/components";
import { purchaseController } from "@/infrastructure/test";

export const CancelSubscriptionButton = (): JSX.Element => {
  return (
    <CancelButton onClick={() => purchaseController.cancelSubscription()} />
  );
};
