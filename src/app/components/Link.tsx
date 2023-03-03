import NextLink from "next/link";
import { type ReactNode } from "react";
import styles from "./Link.module.scss";

interface IProps {
  href: string;
  target?: string;
  children?: ReactNode;
}

export const Link = (props: IProps): JSX.Element => (
  <NextLink className={styles.link} {...props} />
);
