"use client";

import { CancelSubscriptionButton } from "./CancelSubscriptionButton";
import { SettingItem } from "./SettingItem";
import { SubscribeButton } from "./SubscribeButton";
import {
  LoadingPlaceholder,
  Notification,
  SubscriptionDescription,
} from "@/app/components";
import { useSettings } from "@/app/hooks";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { signedIn, subscribed, loading } = useSettings();

  return (
    <SettingItem
      description={
        <>
          {!signedIn && (
            <Notification>
              Subscriptiion to a premium plan requires an account sign-in.
            </Notification>
          )}
          <SubscriptionDescription />
        </>
      }
      title="Premium plan"
    >
      <LoadingPlaceholder loading={loading.subscribed}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
