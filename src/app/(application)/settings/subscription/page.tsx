"use client";

import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { createTitle } from "@/app/utilities";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SubscribeButton } from "../SubscribeButton";
import { CancelButton } from "./CancelButton";

export const metadata = { title: createTitle("Settings") };

export default (): JSX.Element => {
  const { signedIn, subscribed } = useSettings();
  const router = useRouter();

  useEffect(() => {
    if (signedIn === false || subscribed) {
      router.push("/settings");
    }
  }, [signedIn, subscribed]);

  return (
    <main className={styles.container}>
      <Title>Premium plan</Title>
      <div>
        <p>Subscription to a premium plan enables:</p>
        <ul>
          <li>Infinite search history</li>
          <li>Extra word information</li>
        </ul>
      </div>
      <div>
        <SubscribeButton />
        <CancelButton />
      </div>
    </main>
  );
};
