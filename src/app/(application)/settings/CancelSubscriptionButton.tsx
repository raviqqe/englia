"use client";

import { CancelButton } from "@/app/components";
import { purchaseController } from "@/entries/client/purchase-controller";

export const CancelSubscriptionButton = (): JSX.Element => (
  <CancelButton onClick={() => purchaseController.cancelSubscription()} />
);
