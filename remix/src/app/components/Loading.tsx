import classNames from "classnames";
import { type JSX, type Ref } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import styles from "./Loading.module.css";
import { Message } from "./Message.js";

interface Props {
  className?: string;
  ref?: Ref<HTMLDivElement>;
}

export const Loading = ({ className, ref }: Props): JSX.Element => (
  <Message className={classNames(styles.container, className)} ref={ref}>
    <span className={styles.icon}>
      <BiLoaderAlt />
    </span>
    Loading...
  </Message>
);
