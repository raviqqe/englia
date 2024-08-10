import configuration from "@dictionary/application/configuration";
import { type Price } from "@dictionary/application/infrastructure";
import { useLanguage } from "@raviqqe/react-hooks";
import { useAsync } from "@raviqqe/react-hooks";
import styles from "./SubscriptionPrice.module.css";
import { LoadingPlaceholder } from "~/app/components/LoadingPlaceholder.js";
import { purchaseController } from "~/main/client/purchase-controller.js";

const defaultPrice: Price = {
  currency: "usd",
  value: configuration.subscription.price,
};

export const SubscriptionPrice = (): JSX.Element => {
  const language = useLanguage("en");
  const priceState = useAsync(async () => purchaseController.getPrice(), []);
  const price = "value" in priceState ? priceState.value : defaultPrice;

  return (
    <div className={styles.container}>
      <LoadingPlaceholder loading={priceState.loading}>
        <div>
          <span className={styles.price}>
            {new Intl.NumberFormat(language, {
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
