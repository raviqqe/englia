import { type JSX, type ReactNode } from "react";
import { Link } from "react-router";
import styles from "./ExternalLink.module.css";

interface Props {
  children?: ReactNode;
  to: string;
}

export const ExternalLink = (props: Props): JSX.Element => (
  <Link className={styles.link} target="_blank" {...props} />
);
