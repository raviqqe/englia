import { type JSX } from "react";
import { Message } from "./Message.js";
import styles from "~/app/utility.module.css";

export const LoadingText = (): JSX.Element => (
  <Message className={styles.loading}>foo bar baz</Message>
);
