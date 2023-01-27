import styles from "./page.module.scss";
import { WiktionaryNotice } from "./WiktionaryNotice";

export default (): JSX.Element => (
  <div className={styles.container}>
    <WiktionaryNotice />
  </div>
);
