import { Link as Component, type LinkProps } from "@remix-run/react";
import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Link.module.scss";

interface Props
  extends Pick<
    LinkProps,
    "className" | "prefetch" | "to" | "target" | "title"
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
