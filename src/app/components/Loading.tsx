import classNames from "classnames";
import { forwardRef, type Ref } from "react";
import { BiLoaderAlt } from "react-icons/bi/index.esm.js";
import styles from "./Loading.module.scss";
import { LoadingText } from "./LoadingText.jsx";
import { Message } from "./Message.jsx";

interface Props {
  className?: string;
}

export const Loading = forwardRef(
  ({ className }: Props, ref: Ref<HTMLDivElement>): JSX.Element => (
    <Message className={classNames(styles.container, className)} ref={ref}>
      <span className={styles.icon}>
        <BiLoaderAlt />
      </span>
      <LoadingText />
    </Message>
  )
);
Loading.displayName = "Loading";
