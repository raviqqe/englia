import { Message } from "./Message.jsx";
import styles from "@/app/system.module.scss";

export const LoadingText = (): JSX.Element => (
  <Message className={styles.loading}>foo bar baz</Message>
);
