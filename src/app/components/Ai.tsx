import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./Ai.module.scss.js";
import { AiIcon } from "./icons.js";

const classes = classNames.bind(styles);

interface Props {
  multiLine?: boolean;
  children: ReactNode;
}

export const Ai = ({ multiLine, children }: Props): JSX.Element => (
  <div className={classes("container", { multiLine })}>
    <div className={styles.icon}>
      <AiIcon />
    </div>
    <div className={styles.content}>{children}</div>
  </div>
);
