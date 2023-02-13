"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SubscribeButton } from "../SubscribeButton";
import { CancelButton } from "./CancelButton";
import styles from "./SubscriptionModal.module.scss";
import { SubscriptionPrice } from "./SubscriptionPrice";
import { Title, Modal, SubscriptionDescription } from "@/app/components";
import { useSettings } from "@/app/hooks";

export const SubscriptionModal = (): JSX.Element => {
  const { signedIn, subscribed } = useSettings();
  const router = useRouter();

  useEffect(() => {
    if (signedIn === false || subscribed) {
      router.push("/settings");
    }
  }, [signedIn, subscribed]);

  return (
    <Modal>
      <main className={styles.container}>
        <Title>Premium plan</Title>
        <SubscriptionPrice />
        <SubscriptionDescription detailed={true} />
        <div className={styles.buttons}>
          <CancelButton />
          <SubscribeButton />
        </div>
      </main>
    </Modal>
  );
};
