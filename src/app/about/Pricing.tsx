import styles from "./Pricing.module.scss";
import configuration from "@/configuration.json";

export const Pricing = (): JSX.Element => (
  <section className={styles.container}>
    <div>
      <h2 className={styles.title}>Pricing</h2>
      <table className={styles.priceTable}>
        <tbody>
          <tr>
            <th></th>
            <th>Free</th>
            <th>
              <span className={styles.premium}>Premium</span>
              <div className={styles.details}>
                ${configuration.subscription.price} / month in US
              </div>
            </th>
          </tr>
          <tr>
            <td>Word information</td>
            <td>Basic</td>
            <td>
              Enhanced
              <div className={styles.details}>
                variations, coutabilities, examples, etc.
              </div>
            </td>
          </tr>
          <tr>
            <td>Search history</td>
            <td>Limited to 10 words</td>
            <td>No limit</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
);
