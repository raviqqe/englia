import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";

export default (): JSX.Element => (
  <div className={styles.container}>
    <WiktionaryNotice />
  </div>
);
