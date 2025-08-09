import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { LegalLinkList } from "~/app/components/LegalLinkList.js";
import styles from "./Footer.module.css";

export const Footer = (): JSX.Element => (
  <footer className={styles.root}>
    <div>
      Copyright © {new Date().getFullYear()} {configuration.author}. All rights
      reserved.
    </div>
    <div>
      <LegalLinkList />
    </div>
  </footer>
);
