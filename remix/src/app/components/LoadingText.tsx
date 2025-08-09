import type { JSX } from "react";
import styles from "~/app/utility.module.css";
import { Message } from "./Message.js";

export const LoadingText = (): JSX.Element => (
  <Message className={styles.loading}>foo bar baz</Message>
);
