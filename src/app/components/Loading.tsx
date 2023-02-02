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
    <Message ref={ref}>
      <div className={classNames(styles.container, className)}>
        <span className={styles.icon}>
          <BiLoaderAlt />
        </span>
        Loading...
      </div>
    </Message>
  )
);
Loading.displayName = "Loading";
