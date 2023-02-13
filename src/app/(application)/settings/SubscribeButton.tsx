"use client";

import { RiHeartAddFill } from "react-icons/ri";
import { useSettings } from "@/app/hooks";
import { ButtonLink } from "@/app/components";

export const SubscribeButton = (): JSX.Element => {
  const { subscriptionAvailable } = useSettings();

  return (
    <ButtonLink
      disabled={!subscriptionAvailable}
      icon={<RiHeartAddFill />}
      href="/settings/subscription"
    >
      Subscribe
    </ButtonLink>
  );
};
