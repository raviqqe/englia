import { Message } from "./Message";
import { FiLoader } from "react-icons/fi";
import styles from "./Loading.module.scss";

export const Loading = (): JSX.Element => (
  <Message>
    <div className={styles.container}>
      <span className={styles.icon}>
        <FiLoader />
      </span>
      Loading...
    </div>
  </Message>
);
