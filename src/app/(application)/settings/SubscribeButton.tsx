"use client";

import { RiHeartAddFill } from "react-icons/ri";
import { Button } from "@/app/components";
import { useApplication, useSettings } from "@/app/hooks";

export const SubscribeButton = (): JSX.Element => {
  const application = useApplication();
  const { subscriptionAvailable, reload } = useSettings();

  return (
    <Button
      disabled={!subscriptionAvailable}
      icon={<RiHeartAddFill />}
      onClick={async () => {
        await application?.purchaseController.purchaseSubscription();
        await reload();
      }}
    >
      Subscribe
    </Button>
  );
};
