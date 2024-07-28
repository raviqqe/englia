"use client";

import * as configuration from "@dictionary/application/configuration";
import { type Price } from "@dictionary/application/infrastructure";
import { useAsync } from "react-use";
import styles from "./SubscriptionPrice.module.css";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder.jsx";
import { useLocale } from "@/app/hooks/locale.js";
import { purchaseController } from "@/main/client/purchase-controller.js";

const defaultPrice: Price = {
  currency: "usd",
  value: configuration.subscription.price,
};

export const SubscriptionPrice = (): JSX.Element => {
  const locale = useLocale();
  const { value: price = defaultPrice, loading } = useAsync(
    async () => purchaseController.getPrice(),
    [],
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
