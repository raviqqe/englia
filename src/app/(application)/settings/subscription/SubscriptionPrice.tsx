"use client";

import { useAsync } from "react-use";
import styles from "./SubscriptionPrice.module.scss";
import { LoadingPlaceholder } from "@/app/components";
import { useLocale } from "@/app/hooks";
import configuration from "@/configuration.json";
import { purchaseController } from "@/entries/client/purchase-controller";
import { type IPrice } from "@/infrastructure/purchase-controller";

const defaultPrice: IPrice = {
  currency: "usd",
  value: configuration.subscription.price,
};

export const SubscriptionPrice = (): JSX.Element => {
  const locale = useLocale();
  const { value: price = defaultPrice, loading } = useAsync(
    async () => purchaseController.getPrice(),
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
