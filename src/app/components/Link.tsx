import defaultLink from "next/link.js";
import { ReactNode } from "react";
import styles from "./Link.module.scss";
import { defaultImport } from "default-import";

const NextLink = defaultImport(defaultLink);

interface IProps {
  href: string;
  target?: string;
  children?: ReactNode;
}

export const Link = (props: IProps): JSX.Element => (
  <NextLink className={styles.link} {...props} />
);
