"use client";

import { RxCross2 } from "react-icons/rx";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      icon={<RxCross2 />}
      onClick={() => application?.purchaseController.cancelSubscription()}
      theme="secondary"
    >
      Cancel
    </Button>
  );
};
