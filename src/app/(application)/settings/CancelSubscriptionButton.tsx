"use client";

import { CancelButton } from "@/app/components";
import { purchaseController } from "@/main/client";

export const CancelSubscriptionButton = (): JSX.Element => (
  <CancelButton onClick={() => purchaseController.cancelSubscription()} />
);
