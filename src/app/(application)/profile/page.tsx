import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem.jsx";
import { AccountSettingItem } from "./AccountSettingItem.jsx";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem.jsx";
import { ThemeSettingItem } from "./ThemeSettingItem.jsx";
import { WebAppSettingItem } from "./WebAppSettingItem.jsx";
import styles from "./page.module.scss";
import {
  ExternalLink,
  Footer,
  Title,
  WiktionaryNotice,
} from "@/app/components.js";
import { createTitle } from "@/app/utilities.js";
import configuration from "@/configuration.json";

export const runtime = "nodejs";

export const metadata = { title: createTitle("Profile") };

export default (): JSX.Element => (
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
  </main>
);
