"use client";

import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { MdOutlineCancel } from "react-icons/md";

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
