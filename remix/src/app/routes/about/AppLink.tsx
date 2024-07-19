import configuration from "@dictionary/application/configuration";
import styles from "./AppLink.module.css";
import { Link } from "@remix-run/react";

export const AppLink = (): JSX.Element => (
  <Link className={styles.link} to="/" title={`${configuration.name} web app`}>
    Get Started
  </Link>
);
