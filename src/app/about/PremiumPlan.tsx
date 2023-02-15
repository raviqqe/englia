import styles from "./PremiumPlan.module.scss";
import { SubscriptionDescription } from "@/app/components";

export const PremiumPlan = (): JSX.Element => (
  <section className={styles.container}>
    <div>
      <h2 className={styles.title}>Premium plan</h2>
      <div className={styles.description}>
        <SubscriptionDescription />
      </div>
    </div>
  </section>
);
