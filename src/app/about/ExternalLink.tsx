import { type ReactNode } from "react";
import styles from "./ExternalLink.module.scss";
import { ExternalLink as Link } from "@/app/components";

interface Props {
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: Props): JSX.Element => (
  <Link className={styles.link} {...props} />
);
