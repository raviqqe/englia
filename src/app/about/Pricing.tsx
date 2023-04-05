import classNames from "classnames";
import styles from "./Pricing.module.scss";
import { headlineFont } from "./utilities";
import configuration from "@/configuration.json";

export const Pricing = (): JSX.Element => (
  <section className={styles.container} id="pricing">
    <div>
      <h2 className={classNames(styles.title, headlineFont.className)}>
        Pricing
      </h2>
      <p className={styles.description}>
        All basic features including unlimited search are available in a free
        plan.
      </p>
      <table className={styles.priceTable}>
        <tbody>
          <tr>
            <th>Plan</th>
            <th>Free</th>
            <th>Premium</th>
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
