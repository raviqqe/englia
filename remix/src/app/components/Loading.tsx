import classNames from "classnames";
import { forwardRef, type JSX, type Ref } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import styles from "./Loading.module.css";
import { Message } from "./Message.js";

interface Props {
  className?: string;
}

export const Loading = forwardRef(
  ({ className }: Props, ref: Ref<HTMLDivElement>): JSX.Element => (
    <Message className={classNames(styles.container, className)} ref={ref}>
      <span className={styles.icon}>
        <BiLoaderAlt />
      </span>
      Loading...
    </Message>
  ),
);
Loading.displayName = "Loading";
