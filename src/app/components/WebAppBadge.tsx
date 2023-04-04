import { FaChrome, FaFirefox } from "react-icons/fa";
import styles from "./WebAppBadge.module.scss";

export const WebAppBadge = (): JSX.Element => (
  <a className={styles.cotnainer} href="/">
    <div className={styles.icons}>
      <FaChrome />
      <FaFirefox />
    </div>
    <div className="text">Web apps</div>
  </a>
);
