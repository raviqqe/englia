import { Link } from "@remix-run/react";
import { type ReactNode } from "react";
import styles from "./ExternalLink.module.css";

interface Props {
  children?: ReactNode;
  to: string;
}

export const ExternalLink = (props: Props): JSX.Element => (
  <Link className={styles.link} target="_blank" {...props} />
);
