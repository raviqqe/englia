"use client";

import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      onClick={() => application?.purchaseController.cancelSubscription()}
      theme="secondary"
    >
      Cancel
    </Button>
  );
};
