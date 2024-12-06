import configuration from "@dictionary/application/configuration";
import { type JSX } from "react";
import { type MetaFunction, Outlet } from "react-router";
import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem.js";
import { AccountSettingItem } from "./AccountSettingItem.js";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem.js";
import { ThemeSettingItem } from "./ThemeSettingItem.js";
import { WebAppSettingItem } from "./WebAppSettingItem.js";
import styles from "./route.module.css";
import { ExternalLink } from "~/app/components/ExternalLink.js";
import { Footer } from "~/app/components/Footer.js";
import { Title } from "~/app/components/Title.js";
import { WiktionaryNotice } from "~/app/components/WiktionaryNotice.js";
import { createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Profile") }]);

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
        <ExternalLink to="/terms-of-use">Terms of Use</ExternalLink>・
        <ExternalLink to="/privacy-policy">Privacy Policy</ExternalLink>・
        <ExternalLink to={configuration.feedbackUrl}>Feedback</ExternalLink>
      </div>
      <WiktionaryNotice />
    </Footer>
    <Outlet />
  </main>
);
