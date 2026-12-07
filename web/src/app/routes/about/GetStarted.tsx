import type { JSX } from "react";
import { ApplicationBadgeSet } from "~/app/components/ApplicationBadgeSet.js";
import { appListAnchor } from "./anchor.js";
import { Description } from "./Description.js";
import styles from "./GetStarted.module.css";
import { Headline } from "./Headline.js";

export const GetStarted = (): JSX.Element => (
  <section className={styles.root} id={appListAnchor}>
    <div className={styles.content}>
      <Headline>Get Started On Any Device</Headline>
      <Description className={styles.description}>
        Sign in for word lists, flashcards, and sync across the web, Android,
        iOS, and Windows.
      </Description>
      <ApplicationBadgeSet className={styles.applicationBadges} />
      <p className={styles.note}>
        The Pro plan for an unlimited experience is currently available only to
        limited users.
      </p>
    </div>
  </section>
);
