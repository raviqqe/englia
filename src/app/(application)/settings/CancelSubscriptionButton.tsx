"use client";

import { CancelButton } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <CancelButton
      onClick={() => application?.purchaseController.cancelSubscription()}
    />
  );
};
