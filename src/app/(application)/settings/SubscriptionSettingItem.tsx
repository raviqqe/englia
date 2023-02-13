"use client";

import { CancelSubscriptionButton } from "./CancelSubscriptionButton";
import { SettingItem } from "./SettingItem";
import { SubscribeButton } from "./SubscribeButton";
import { SubscriptionDescription } from "@/app/components";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { useSettings } from "@/app/hooks";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { subscribed } = useSettings();

  return (
    <SettingItem
      description={<SubscriptionDescription />}
      title="Premium plan 🎁"
    >
      <LoadingPlaceholder loading={subscribed === null}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
