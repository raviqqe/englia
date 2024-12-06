import { type JSX } from "react";
import { Description } from "./Description.js";
import styles from "./GetStarted.module.css";
import { Headline } from "./Headline.js";
import { ApplicationBadgeSet } from "~/app/components/ApplicationBadgeSet.js";

export const GetStarted = (): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.content}>
      <Headline>Get Started On Any Device</Headline>
      <Description className={styles.description}>
        Experience the convenience of our dictionary app on any device, ensuring
        language learning is always within reach. Simply follow the links below
        to download from your preferred app store and embark on your journey to
        vocabulary mastery today!
      </Description>
      <ApplicationBadgeSet className={styles.applicationBadges} />
    </div>
  </div>
);
