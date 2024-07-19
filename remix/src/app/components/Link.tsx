import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Link.module.css";
import { Link as Component, LinkProps } from "@remix-run/react";

interface Props
  extends Pick<LinkProps, "className" | "to" | "target" | "title"> {
  children?: ReactNode;
}

export const Link = ({ className, ...props }: Props): JSX.Element => (
  <Component className={classNames(styles.link, className)} {...props} />
);
