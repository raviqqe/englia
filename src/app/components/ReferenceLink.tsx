import classNames from "classnames";
import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { type ReactNode } from "react";
import styles from "./ReferenceLink.module.scss";

const Link = defaultImport(defaultLink);

interface Props {
  href: string;
  children: ReactNode;
  className?: string;
}

export const ReferenceLink = ({
  href,
  children,
  className,
}: Props): JSX.Element => (
  <Link className={classNames(styles.container, className)} href={href}>
    {children}
  </Link>
);
