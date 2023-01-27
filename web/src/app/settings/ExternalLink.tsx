import Link from "next/link";
import { ReactNode } from "react";
import styles from "./ExternalLink.module.scss";

interface IProps {
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: IProps) => (
  <Link className={styles.link} target="_blank" {...props} />
);
