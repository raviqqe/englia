import classNames from "classnames";
import { defaultImport } from "default-import";
import defaultLink, { type LinkProps } from "next/link.js";
import { type HTMLAttributes, type ReactNode } from "react";
import styles from "./ReferenceLink.module.scss";

const Link = defaultImport(defaultLink);

interface Props
  extends Required<
    Pick<LinkProps & HTMLAttributes<HTMLAnchorElement>, "href" | "title">
  > {
  children: ReactNode;
  className?: string;
}

export const ReferenceLink = ({
  children,
  className,
  ...rest
}: Props): JSX.Element => (
  <Link
    {...rest}
    className={classNames(styles.container, className)}
    title="foo"
  >
    {children}
  </Link>
);
