"use client";

import { Button } from "@/app/components";
import { RiHeartAddFill } from "react-icons/ri";
import { useApplication } from "@/app/hooks";
import { useAsync } from "react-use";

interface IProps {
  onClick?: () => void;
}

export const SubscribeButton = ({ onClick }: IProps): JSX.Element => {
  const application = useApplication();
  const { value: subscriptionAvailable } = useAsync(async () =>
    application?.subscriptionAvailabililtyChecker.check()
  );

  return (
    <Button
      icon={<RiHeartAddFill />}
      disabled={!subscriptionAvailable}
      onClick={async () => {
        await application?.purchaseController.purchaseSubscription();
        onClick?.();
      }}
    >
      Subscribe
    </Button>
  );
};
