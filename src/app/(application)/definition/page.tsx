import { type Metadata } from "next";
import styles from "./page.module.scss";
import { Title } from "@/app/components/Title.jsx";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay.jsx";
import { createTitle } from "@/app/utility.js";
import configuration from "@/configuration.json";

export const runtime = "edge";

export const revalidate = configuration.wordsOfTheDay.age;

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
      <WordsOfTheDay prefetch={false} />
    </div>
  </div>
);
