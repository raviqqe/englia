import classNames from "classnames";
import defaultNextLink from "next/link.js";
import { type ReactNode } from "react";
import styles from "./Link.module.scss";
import { defaultImport } from "default-import";

const NextLink = defaultImport(defaultNextLink);

interface Props {
  href: string;
  target?: string;
  className?: string;
  children?: ReactNode;
}

export const Link = ({ className, ...props }: Props): JSX.Element => (
  <NextLink className={classNames(styles.link, className)} {...props} />
);
