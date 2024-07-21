import configuration from "@dictionary/application/configuration";
import styles from "./Footer.module.scss";
import { LegalLinkList } from "~/app/components/LegalLinkList.jsx";

export const Footer = (): JSX.Element => (
  <footer className={styles.container}>
    <div>
      Copyright © {new Date().getFullYear()} {configuration.author}. All rights
      reserved.
    </div>
    <div>
      <LegalLinkList />
    </div>
  </footer>
);
