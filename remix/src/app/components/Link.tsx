import classNames from "classnames";
import { type HTMLProps, type ReactNode } from "react";
import styles from "./Link.module.css";

interface Props
  extends Pick<
    HTMLProps<HTMLAnchorElement>,
    "className" | "href" | "target" | "title"
  > {
  children?: ReactNode;
}

export const Link = ({ className, ...props }: Props): JSX.Element => (
  <a className={classNames(styles.link, className)} {...props} />
);
