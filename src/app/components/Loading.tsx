import classNames from "classnames";
import { forwardRef, Ref } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import styles from "./Loading.module.scss.js";
import { LoadingText } from "./LoadingText.js";
import { Message } from "./Message.js";

interface IProps {
  className?: string;
}

export const Loading = forwardRef(
  ({ className }: IProps, ref: Ref<HTMLDivElement>): JSX.Element => (
    <Message className={classNames(styles.container, className)} ref={ref}>
      <span className={styles.icon}>
        <BiLoaderAlt />
      </span>
      <LoadingText />
    </Message>
  )
);
Loading.displayName = "Loading";
