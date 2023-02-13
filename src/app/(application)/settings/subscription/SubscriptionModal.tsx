"use client";

import styles from "./SubscriptionModal.module.scss";
import { Title } from "@/app/components";
import { useApplication, useSettings } from "@/app/hooks";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SubscribeButton } from "../SubscribeButton";
import { CancelButton } from "./CancelButton";
import { useAsync } from "react-use";
import { Modal } from "@/app/components";
import { SubscriptionDescription } from "@/app/components";

export const SubscriptionModal = (): JSX.Element => {
  const application = useApplication();
  const { signedIn, subscribed } = useSettings();
  const router = useRouter();

  useEffect(() => {
    if (signedIn === false || subscribed) {
      router.push("/settings");
    }
  }, [signedIn, subscribed]);

  const { value: price } = useAsync(
    async () => application?.purchaseController.getPrice(),
    []
  );

  return (
    <Modal>
      <main className={styles.container}>
        <Title>Premium plan</Title>
        <div className={styles.price}>
          {price &&
            new Intl.NumberFormat(window.navigator.language, {
              style: "currency",
              currency: price.currency,
            }).format(price.value)}
        </div>
        <div>
          <SubscriptionDescription />
          <p>A premium plan provides:</p>
          <ul>
            <li>Infinite search history</li>
            <li>Extra word information</li>
          </ul>
        </div>
        <div className={styles.buttons}>
          <CancelButton />
          <SubscribeButton />
        </div>
      </main>
    </Modal>
  );
};
