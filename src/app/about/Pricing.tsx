import classNames from "classnames";
import styles from "./Pricing.module.scss.js";
import { headlineFont } from "./utilities.js";
import configuration from "@/configuration.json.js";

export const Pricing = (): JSX.Element => (
  <section className={styles.container} id="pricing">
    <div>
      <h2 className={classNames(styles.title, headlineFont.className)}>
        Pricing
      </h2>
      <p className={styles.description}>
        Subscribe to a premium plan for ad-free experience! All basic features
        including unlimited search and storage are available in a free plan.
      </p>
      <table className={styles.table}>
        <tbody>
          <tr>
            <th>Plan</th>
            <th>Free</th>
            <th className={styles.premium}>Premium</th>
          </tr>
          <tr>
            <td>Price</td>
            <td>$0</td>
            <td>${configuration.subscription.price} per month in US</td>
          </tr>
          <tr>
            <td>Ads</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
          <tr>
            <td>
              Word Search,
              <br />
              Search History,
              <br />
              Word Lists
            </td>
            <td>Unlimited</td>
            <td>Unlimited</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
);
