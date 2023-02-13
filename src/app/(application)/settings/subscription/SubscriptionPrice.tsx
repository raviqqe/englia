"use client";

import { useAsync } from "react-use";
import styles from "./SubscriptionPrice.module.scss";
import { LoadingPlaceholder } from "@/app/components";
import { useApplication } from "@/app/hooks";

const getLocale = (): string => window?.navigator.language ?? "en";

export const SubscriptionPrice = (): JSX.Element => {
  const application = useApplication();
  const { value: price = { currency: "usd", value: 0 }, loading } = useAsync(
    async () => application?.purchaseController.getPrice(),
    []
  );

  return (
    <LoadingPlaceholder loading={loading}>
      <div className={styles.container}>
        {new Intl.NumberFormat(getLocale(), {
          currency: price.currency,
          style: "currency",
        }).format(price.value)}
        <span className={styles.period}>per month</span>
      </div>
    </LoadingPlaceholder>
  );
};
