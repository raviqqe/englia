"use client";

import styles from "./CancelSubscriptionButton.module.scss";
import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();

  return (
    <Button
      className={styles.button}
      onClick={() => application?.purchaseController.cancelSubscription()}
    >
      Cancel
    </Button>
  );
};
