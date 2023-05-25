"use client";

import styles from "./SubscriptionPrice.module.scss";
import { useLocale } from "@/app/hooks.js";
import configuration from "@/configuration.json";
import { type Price } from "@/infrastructure/purchase-controller.js";
import { purchaseController } from "@/main/client.js";
import { Suspense, cache, use } from "react";

const defaultPrice: Price = {
  currency: "usd",
  value: configuration.subscription.price,
};

const getPrice = cache(() => purchaseController.getPrice());

const Price = (): JSX.Element => {
  const locale = useLocale();
  const price = use(getPrice()) ?? defaultPrice;

  return (
    <div>
      <span className={styles.price}>
        {new Intl.NumberFormat(locale, {
          currency: price.currency,
          style: "currency",
        }).format(price.value)}
      </span>
      <span className={styles.period}>per month</span>
    </div>
  );
};

export const SubscriptionPrice = (): JSX.Element => {
  return (
    <div className={styles.container}>
      <Suspense fallback={}>
        <Price />
      </Suspense>
      <p className={styles.description}>
        Subscription is renewed and charged for every month automatically.
        Cancel anytime.
      </p>
    </div>
  );
};
