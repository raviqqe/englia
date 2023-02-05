"use client";

import { Button } from "@/app/components";
import { RiHeartAddFill } from "react-icons/ri";
import { useApplication } from "@/app/hooks";

export const SubscribeButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      icon={<RiHeartAddFill />}
      onClick={async () => {
        await application?.purchaseController.purchaseSubscription();
      }}
    >
      Subscribe
    </Button>
  );
};
