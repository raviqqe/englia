import styles from "./SubscriptionDescription.module.scss";

interface IProps {
  detailed?: boolean;
}

export const SubscriptionDescription = ({ detailed }: IProps): JSX.Element => (
  <div className={styles.container}>
    <p>A premium plan provides:</p>
    <ul>
      <li>Infinite search history</li>
      <li>Extra word information</li>
    </ul>
    {detailed && (
      <p className={styles.payment}>
        Subscription is renewed and charged for every month automatically.
        Cancel anytime.
      </p>
    )}
    <p>
      Currently, you can subscribe the premium plan only through Android apps.
    </p>
  </div>
);
