import classNames from "classnames";
import { defaultImport } from "default-import";
import defaultLink, { type LinkProps } from "next/link.js";
import { type HTMLProps, type ReactNode } from "react";
import styles from "./Link.module.scss";

const NextLink = defaultImport(defaultLink);

interface Props
  extends Pick<
    LinkProps & HTMLProps<HTMLAnchorElement>,
    "className" | "href" | "target" | "title"
  > {
  children?: ReactNode;
}

export const Link = ({ className, ...props }: Props): JSX.Element => (
  <NextLink className={classNames(styles.link, className)} {...props} />
);
