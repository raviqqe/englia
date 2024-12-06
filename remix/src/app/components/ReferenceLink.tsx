import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import { Link, type LinkProps } from "react-router";
import styles from "./ReferenceLink.module.css";

interface Props extends Pick<LinkProps, "className" | "title" | "to"> {
  children: ReactNode;
}

export const ReferenceLink = ({
  children,
  className,
  ...rest
}: Props): JSX.Element => (
  <Link {...rest} className={classNames(styles.container, className)}>
    {children}
  </Link>
);
