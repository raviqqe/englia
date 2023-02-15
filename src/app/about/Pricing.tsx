import styles from "./Pricing.module.scss";
import { SectionTitle } from "./SectionTitle";

export const Pricing = (): JSX.Element => (
  <section className={styles.container}>
    <div>
      <SectionTitle>Pricing</SectionTitle>
      <table className={styles.priceTable}>
        <tbody>
          <tr>
            <th>Feature</th>
            <th>Free</th>
            <th className={styles.premium}>Premium</th>
          </tr>
          <tr>
            <td>Word search</td>
            <td>Basic</td>
            <td>
              Richer information
              <br />
              <span className={styles.details}>
                variations, coutabilities, examples etc.
              </span>
            </td>
          </tr>
          <tr>
            <td>Search history</td>
            <td>Limited to 10 words</td>
            <td>Infinite</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
);
