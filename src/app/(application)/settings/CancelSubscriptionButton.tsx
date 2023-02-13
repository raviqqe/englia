"use client";

import { useApplication } from "@/app/hooks";
import { CancelButton } from "@/app/components";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <CancelButton
      onClick={() => application?.purchaseController.cancelSubscription()}
    />
  );
};
