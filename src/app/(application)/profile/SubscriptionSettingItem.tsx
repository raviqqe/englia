"use client";

import { Notification } from "@/app/components/Notification.jsx";
import { CancelSubscriptionButton } from "./CancelSubscriptionButton.js";
import { SettingItem } from "./SettingItem.js";
import { SubscribeButton } from "./SubscribeButton.js";
import { useSettings } from "@/app/hooks/settings.jsx";
import { PremiumPlanDescription } from "@/app/components/PremiumPlanDescription.jsx";
import { BooleanStatus } from "@/app/components/BooleanStatus.jsx";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder.jsx";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { signedIn, subscribed, loading } = useSettings();

  return (
    <SettingItem
      description={
        <>
          {!signedIn && (
            <Notification>
              Subscription to a premium plan requires account sign-in.
            </Notification>
          )}
          <PremiumPlanDescription />
        </>
      }
      status={
        !loading.subscribed && (
          <BooleanStatus
            disabledText="Not subscribed"
            enabled={subscribed}
            enabledText="Subscribed"
          />
        )
      }
      title="Premium plan"
    >
      <LoadingPlaceholder loading={loading.subscribed}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
