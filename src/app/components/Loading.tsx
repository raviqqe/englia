import { Message } from "./Message";
import { FiLoader } from "react-icons/fi";
import styles from "./Loading.module.scss";

export const Loading = (): JSX.Element => (
  <Message>
    <span className={styles.icon}>
      <FiLoader />
    </span>
    Loading...
  </Message>
);
