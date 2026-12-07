import configuration from "@dictionary/application/configuration";
import type { JSX, ReactNode } from "react";
import { Link } from "react-router";
import styles from "./AppLink.module.css";

interface Props {
  children: ReactNode;
}

export const AppLink = ({ children }: Props): JSX.Element => (
  <Link
    className={styles.link}
    prefetch="viewport"
    title={`${configuration.name} web app`}
    to="/definition"
  >
    {children}
  </Link>
);
