import configuration from "@dictionary/application/configuration";
import { type JSX } from "react";
import { Link } from "react-router";
import styles from "./AppLink.module.css";

export const AppLink = (): JSX.Element => (
  <Link
    className={styles.link}
    prefetch="viewport"
    title={`${configuration.name} web app`}
    to="/definition"
  >
    Get Started
  </Link>
);
