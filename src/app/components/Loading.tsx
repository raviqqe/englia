import { Message } from "./Message";
import { BiLoaderAlt } from "react-icons/bi";
import styles from "./Loading.module.scss";

export const Loading = (): JSX.Element => (
  <Message>
    <div className={styles.container}>
      <span className={styles.icon}>
        <BiLoaderAlt />
      </span>
      Loading...
    </div>
  </Message>
);
