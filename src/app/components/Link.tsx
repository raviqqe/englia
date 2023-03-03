import NextLink from "next/link";
import { ReactNode } from "react";
import styles from "./Link.module.scss.js";

interface IProps {
  href: string;
  target?: string;
  children?: ReactNode;
}

export const Link = (props: IProps): JSX.Element => (
  <NextLink className={styles.link} {...props} />
);
