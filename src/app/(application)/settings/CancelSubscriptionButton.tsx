"use client";

import { MdOutlineCancel } from "react-icons/md";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      icon={<MdOutlineCancel />}
      onClick={() => application?.purchaseController.cancelSubscription()}
      theme="secondary"
    >
      Cancel
    </Button>
  );
};
