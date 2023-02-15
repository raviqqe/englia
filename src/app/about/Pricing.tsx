import styles from "./Pricing.module.scss";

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
            </th>
          </tr>
          <tr>
            <td>Word information</td>
            <td>Basic</td>
            <td>
              Enhanced
              <br />
              <span className={styles.details}>
                variations, coutabilities, examples, etc.
              </span>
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
