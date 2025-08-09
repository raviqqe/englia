import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import { Link as Component, type LinkProps } from "react-router";
import styles from "./Link.module.css";

interface Props
  extends Pick<
    LinkProps,
    "className" | "prefetch" | "target" | "title" | "to"
  > {
  children?: ReactNode;
}

export const Link = ({ className, ...props }: Props): JSX.Element => (
  <Component
    className={classNames(styles.link, className)}
    prefetch="viewport"
    {...props}
  />
);
