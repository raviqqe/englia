import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { ExternalLink } from "~/app/components/ExternalLink.js";
import { LegalLinkList } from "~/app/components/LegalLinkList.js";
import styles from "./Footer.module.css";

export const Footer = (): JSX.Element => (
  <footer className={styles.root}>
    <div>
      Copyright © {new Date().getFullYear()} {configuration.author}. All rights
      reserved.
    </div>
    <div>
      <LegalLinkList />・
      <ExternalLink to={configuration.feedbackUrl}>Feedback</ExternalLink>・
      <ExternalLink to={configuration.repositoryUrl}>GitHub</ExternalLink>
    </div>
  </footer>
);
