"use client";

import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { useApplication, useSettings } from "@/app/hooks";
import { createTitle } from "@/app/utilities";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SubscribeButton } from "../SubscribeButton";
import { CancelButton } from "./CancelButton";

export const metadata = { title: createTitle("Settings") };

export default (): JSX.Element => {
  const application = useApplication();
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
      <div className={styles.price}>
        {application?.purchaseController.getPrice()}
      </div>
      <div>
        <p>A premium plan provides:</p>
        <ul>
          <li>Infinite search history</li>
          <li>Extra word information</li>
        </ul>
      </div>
      <div className={styles.button}>
        <SubscribeButton />
        <CancelButton />
      </div>
    </main>
  );
};
