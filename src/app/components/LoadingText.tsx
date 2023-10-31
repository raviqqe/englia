import { Message } from "./Message.jsx";
import styles from "@/app/system.module.scss";

export const LoadingText = (): JSX.Element => (
  <Message className={styles.loaded}>foo bar baz</Message>
);
