"use client";

import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { createTitle } from "@/app/utilities";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { CancelSubscriptionButton } from "../CancelSubscriptionButton";
import { SubscribeButton } from "../SubscribeButton";

export const metadata = { title: createTitle("Settings") };

export default (): JSX.Element => {
  const { signedIn, reload } = useSettings();
  const router = useRouter();

  useEffect(() => {
    router.push("/settings");
  });

  return (
    <main className={styles.container}>
      <Title>Premium plan</Title>
      <div>
        <p>Subscription to a premium plan enables:</p>
        <ul>
          <li>Infinite search history</li>
          <li>Extra word information</li>
        </ul>
        <p>Currently, a premium plan is available only through Android apps.</p>
      </div>
      <LoadingPlaceholder loading={subscribed === null}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </main>
  );
};
