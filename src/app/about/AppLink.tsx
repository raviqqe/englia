import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import styles from "./AppLink.module.css";
import configuration from "@/configuration.json";

const Link = defaultImport(defaultLink);

export const AppLink = (): JSX.Element => (
  <Link
    className={styles.link}
    href="/"
    title={`${configuration.name} web app`}
  >
    Get Started
  </Link>
);
