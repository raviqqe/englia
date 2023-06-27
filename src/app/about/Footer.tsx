import { LegalLinkList } from "@/app/components/LegalLinkList.jsx";
import styles from "./Footer.module.scss";
import configuration from "@/configuration.json";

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
