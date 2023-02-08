"use client";

import { RiHeartAddFill } from "react-icons/ri";
import { useAsync } from "react-use";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

interface IProps {
  onClick?: () => void;
}

export const SubscribeButton = ({ onClick }: IProps): JSX.Element => {
  const application = useApplication();
  const { value: subscriptionAvailable } = useAsync(
    async () => application?.subscriptionAvailabilityChecker.check(),
    [application]
  );

  return (
    <Button
      disabled={!subscriptionAvailable}
      icon={<RiHeartAddFill />}
      onClick={async () => {
        await application?.purchaseController.purchaseSubscription();
        onClick?.();
      }}
    >
      Subscribe
    </Button>
  );
};
