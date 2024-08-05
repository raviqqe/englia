import { Link, type LinkProps } from "@remix-run/react";
import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./ReferenceLink.module.css";

interface Props extends Pick<LinkProps, "className" | "to" | "title"> {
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
