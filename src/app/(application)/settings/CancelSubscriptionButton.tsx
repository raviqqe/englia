"use client";

import { CancelButton } from "@/app/components/index";
import { useApplication } from "@/app/hooks/index";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <CancelButton
      onClick={() => application?.purchaseController.cancelSubscription()}
    />
  );
};
