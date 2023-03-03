import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem.js";
import { AccountSettingItem } from "./AccountSettingItem.js";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem.js";
import { ThemeSettingItem } from "./ThemeSettingItem.js";
import { WebAppSettingItem } from "./WebAppSettingItem.js";
import { WiktionaryNotice } from "./WiktionaryNotice.js";
import styles from "./page.module.scss.js";
import { ExternalLink, Footer, Title } from "@/app/components.js";
import { createTitle } from "@/app/utilities.js";
import configuration from "@/configuration.json.js";

export const metadata = { title: createTitle(["Settings"]) };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title>Settings</Title>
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
