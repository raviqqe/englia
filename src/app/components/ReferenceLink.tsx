import { ReactNode } from "react";
import { Link } from "./Link.jsx";
import styles from "./ReferenceLink.module.scss";
import classNames from "classnames";

interface Props {
  href: string;
  children: ReactNode;
  className?: string;
}

export const ReferenceLink = ({ href, children, className }: Props) => (
  <Link className={classNames(styles.container, className)} href={href}>
    {children}
  </Link>
);
