"use client";

import { RiHeartAddFill } from "react-icons/ri";
import { Button } from "@/app/components";
import { useApplication, useSettings } from "@/app/hooks";

export const SubscribeButton = (): JSX.Element => {
  const application = useApplication();
  const { reload } = useSettings();

  return (
    <Button
      icon={<RiHeartAddFill />}
      onClick={async () => {
        await application?.purchaseController.purchaseSubscription();
        reload();
      }}
    >
      Subscribe
    </Button>
  );
};
