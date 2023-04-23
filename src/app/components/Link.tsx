import classNames from "classnames";
import NextLink from "next/link";
import { type ReactNode } from "react";
import styles from "./Link.module.scss";

interface Props {
  href: string;
  target?: string;
  className?: string;
  children?: ReactNode;
}

export const Link = ({ className, ...props }: Props): JSX.Element => (
  <NextLink
    className={classNames(styles.link, className)}
    prefetch={false}
    {...props}
  />
);
