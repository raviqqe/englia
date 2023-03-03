"use client";

import { CancelSubscriptionButton } from "./CancelSubscriptionButton";
import { SettingItem } from "./SettingItem";
import { SubscribeButton } from "./SubscribeButton";
import {
  LoadingPlaceholder,
  SubscriptionDescription,
} from "@/app/components/index";
import { useSettings } from "@/app/hooks/index";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { subscribed, loading } = useSettings();

  return (
    <SettingItem description={<SubscriptionDescription />} title="Premium plan">
      <LoadingPlaceholder loading={loading.subscribed}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
