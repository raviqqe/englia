"use client";

import { CancelButton } from "@/app/components.js";
import { useApplication } from "@/app/hooks/index.js";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <CancelButton
      onClick={() => application?.purchaseController.cancelSubscription()}
    />
  );
};
