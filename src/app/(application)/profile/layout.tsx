import { type ReactNode } from "react";
import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem.jsx";
import { AccountSettingItem } from "./AccountSettingItem.jsx";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem.jsx";
import { ThemeSettingItem } from "./ThemeSettingItem.jsx";
import { WebAppSettingItem } from "./WebAppSettingItem.jsx";
import styles from "./layout.module.css";
import { ExternalLink } from "@/app/components/ExternalLink.jsx";
import { Footer } from "@/app/components/Footer.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WiktionaryNotice } from "@/app/components/WiktionaryNotice.jsx";
import configuration from "@/configuration.json";

export const runtime = "nodejs";

interface Props {
  children?: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <Title>Profile</Title>
    <div className={styles.items}>
      <AccountSettingItem />
      <SubscriptionSettingItem />
      <ThemeSettingItem />
      <WebAppSettingItem />
      <AccountDeletionSettingItem />
    </div>
    <Footer className={styles.footer}>
      <div>
        <ExternalLink href="/terms-of-use">Terms of Use</ExternalLink>・
        <ExternalLink href="/privacy-policy">Privacy Policy</ExternalLink>・
        <ExternalLink href={configuration.feedbackUrl}>Feedback</ExternalLink>
      </div>
      <WiktionaryNotice />
    </Footer>
    {children}
  </main>
);
