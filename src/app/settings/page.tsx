import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { GoogleSignIn } from "./GoogleSignIn";

export default (): JSX.Element => (
  <div className={styles.container}>
    <GoogleSignIn />
    <WiktionaryNotice />
  </div>
);
