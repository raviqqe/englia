import { type Metadata } from "next";
import styles from "./page.module.scss";
import { Title } from "@/app/components/Title.jsx";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay.jsx";
import { createTitle } from "@/app/utility.js";

// TODO Enable this when Next.js is fixed.
// https://github.com/vercel/next.js/issues/52743
// https://github.com/vercel/next.js/issues/51788
// export const runtime = "edge";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: createTitle("Word Definitions"),
};

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title>Word Definitions</Title>
    <div className={styles.content}>
      <WelcomeMessage emoji="📚" title="Definitions">
        Uncover word meanings instantly with Englia Definitions. Explore the
        power of our AI-driven English dictionary. Start now!
      </WelcomeMessage>
      <WordsOfTheDay prefetch />
    </div>
  </div>
);
