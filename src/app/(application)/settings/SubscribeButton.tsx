"use client";

import { RiHeartAddFill } from "react-icons/ri";
import { useAsync } from "react-use";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { useRouter } from "next/navigation";

export const SubscribeButton = (): JSX.Element => {
  const application = useApplication();
  const { value: subscriptionAvailable } = useAsync(
    async () => application?.subscriptionAvailabilityChecker.check(),
    [application]
  );
  const router = useRouter();

  return (
    <Button
      disabled={!subscriptionAvailable}
      icon={<RiHeartAddFill />}
      onClick={async () => {
        await application?.purchaseController.purchaseSubscription();
        router.refresh();
      }}
    >
      Subscribe
    </Button>
  );
};
