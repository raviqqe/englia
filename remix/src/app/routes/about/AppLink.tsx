import configuration from "@dictionary/application/configuration";
import { Link } from "@remix-run/react";
import styles from "./AppLink.module.css";

export const AppLink = (): JSX.Element => (
  <Link className={styles.link} title={`${configuration.name} web app`} to="/">
    Get Started
  </Link>
);
