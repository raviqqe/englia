import styles from "./Pricing.module.scss.js";
import configuration from "@/configuration.json.js";

export const Pricing = (): JSX.Element => (
  <section className={styles.container} id="pricing">
    <div>
      <h2 className={styles.title}>Pricing</h2>
      <p className={styles.description}>
        All basic features including unlimited search are available in a free
        plan.
      </p>
      <table className={styles.priceTable}>
        <tbody>
          <tr>
            <th></th>
            <th className={styles.free}>Free</th>
            <th>
              <span>Premium</span>
            </th>
          </tr>
          <tr>
            <td>Price</td>
            <td>$0</td>
            <td>${configuration.subscription.price} per month in US</td>
          </tr>
          <tr>
            <td>Definition search</td>
            <td>Unlimited</td>
            <td>Unlimited</td>
          </tr>
          <tr>
            <td>Word information</td>
            <td>All</td>
            <td>All</td>
          </tr>
          <tr>
            <td>Search history</td>
            <td>
              <span>Limited to</span>{" "}
              <span>{configuration.searchHistory.limit} words</span>
            </td>
            <td>
              <b>Unlimited</b>
            </td>
          </tr>
          <tr>
            <td>Word lists</td>
            <td>
              <span>Limited to</span>{" "}
              <span>{configuration.wordList.limit} lists</span>
            </td>
            <td>
              <b>Unlimited</b>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
);
