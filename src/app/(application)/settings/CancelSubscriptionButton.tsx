"use client";

import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      theme="secondary"
      onClick={() => application?.purchaseController.cancelSubscription()}
    >
      Cancel
    </Button>
  );
};
