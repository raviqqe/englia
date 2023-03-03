"use client";

import { useAsync } from "react-use";
import styles from "./SubscriptionPrice.module.scss";
import { LoadingPlaceholder } from "@/app/components/index.js";
import { useApplication, useLocale } from "@/app/hooks/index.js";
import configuration from "@/configuration.json";
import { type IPrice } from "@/infrastructure/purchase-controller.js";

const defaultPrice: IPrice = {
  currency: "usd",
  value: configuration.subscription.price,
};

export const SubscriptionPrice = (): JSX.Element => {
  const application = useApplication();
  const locale = useLocale();
  const { value: price = defaultPrice, loading } = useAsync(
    async () => application?.purchaseController.getPrice(),
    []
  );

  return (
    <div className={styles.container}>
      <LoadingPlaceholder loading={loading}>
        <div>
          <span className={styles.price}>
            {new Intl.NumberFormat(locale, {
              currency: price.currency,
              style: "currency",
            }).format(price.value)}
          </span>
          <span className={styles.period}>per month</span>
        </div>
      </LoadingPlaceholder>
      <p className={styles.description}>
        Subscription is renewed and charged for every month automatically.
        Cancel anytime.
      </p>
    </div>
  );
};
