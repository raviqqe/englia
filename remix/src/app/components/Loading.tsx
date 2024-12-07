import classNames from "classnames";
import { type FC, forwardRef, type JSX, type Ref } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import styles from "./Loading.module.css";
import { Message } from "./Message.js";

interface Props {
  className?: string;
}

export const Loading: FC<Props> = forwardRef(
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
