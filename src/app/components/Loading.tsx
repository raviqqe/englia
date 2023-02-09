import classNames from "classnames";
import { forwardRef, Ref } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import styles from "./Loading.module.scss";
import { Message } from "./Message";

interface IProps {
  className?: string;
}

export const Loading = forwardRef(
  ({ className }: IProps, ref: Ref<HTMLDivElement>): JSX.Element => (
    <Message className={classNames(styles.container, className)} ref={ref}>
      <span className={styles.icon}>
        <BiLoaderAlt />
      </span>
      Loading...
    </Message>
  )
);
Loading.displayName = "Loading";
