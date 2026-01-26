import { useAsync, useLanguage } from "@raviqqe/react-hooks";
import type { JSX } from "react";
import { LoadingPlaceholder } from "~/app/components/LoadingPlaceholder.js";
import { purchaseController } from "~/main/client/purchase-controller.js";
import styles from "./SubscriptionPrice.module.css";

export const SubscriptionPrice = (): JSX.Element => {
  const language = useLanguage("en");
  const { loading, value: price } = useAsync(
    () => purchaseController.getPrice(),
    [],
  );

  return (
    <div className={styles.root}>
      <LoadingPlaceholder loading={loading}>
        {price ? (
          <div>
            <span className={styles.price}>
              {new Intl.NumberFormat(language, {
                currency: price.currency,
                style: "currency",
              }).format(price?.value)}
            </span>
            <span className={styles.period}>per month</span>
          </div>
        ) : (
          "N/A"
        )}
      </LoadingPlaceholder>
      <p className={styles.description}>
        Subscription is renewed and charged for every month automatically.
        Cancel anytime.
      </p>
    </div>
  );
};
