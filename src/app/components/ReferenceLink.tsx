import classNames from "classnames";
import { defaultImport } from "default-import";
import defaultLink, { type LinkProps } from "next/link.js";
import { type HTMLProps, type ReactNode } from "react";
import styles from "./ReferenceLink.module.scss";

const Link = defaultImport(defaultLink);

interface Props
  extends Pick<
    LinkProps & HTMLProps<HTMLAnchorElement>,
    "className" | "href" | "title"
  > {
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
