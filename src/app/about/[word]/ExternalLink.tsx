import Link from "next/link";
import { ReactNode } from "react";
import styles from "./ExternalLink.module.scss.js";

interface IProps {
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: IProps): JSX.Element => (
  <Link className={styles.link} target="_blank" {...props} />
);
