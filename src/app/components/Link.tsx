import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { type ReactNode } from "react";
import styles from "./Link.module.scss";

const NextLink = defaultImport(defaultLink);

interface IProps {
  href: string;
  target?: string;
  children?: ReactNode;
}

export const Link = (props: IProps): JSX.Element => (
  <NextLink className={styles.link} {...props} />
);
