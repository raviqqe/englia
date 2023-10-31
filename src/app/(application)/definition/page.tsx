import { type Metadata } from "next";
import styles from "./page.module.scss";
import { Title } from "@/app/components/Title.js";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.js";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay.js";
import { createTitle } from "@/app/utility.js";

export const runtime = "edge";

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
