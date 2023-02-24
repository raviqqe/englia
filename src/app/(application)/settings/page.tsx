import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem";
import { DarkModeSettingItem } from "./DarkModeSettingItem";
import { DeviceSyncSettingItem } from "./DeviceSyncSettingItem";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem";
import { WebAppSettingItem } from "./WebAppSettingItem";
import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { ExternalLink, Footer, Title } from "@/app/components";
import { createTitle } from "@/app/utilities";
import configuration from "@/configuration.json";

export const metadata = { title: createTitle(["Settings"]) };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title>Settings</Title>
    <div className={styles.items}>
      <DeviceSyncSettingItem />
      <SubscriptionSettingItem />
      <DarkModeSettingItem />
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
