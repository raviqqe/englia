import { type Metadata } from "next";
import { SearchPromotion } from "./SearchPromotion.jsx";
import styles from "./page.module.scss";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay.jsx";
import { Title, WelcomeMessage } from "@/app/components.js";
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
      <SearchPromotion className={styles.promotion} />
      <WelcomeMessage title="Definitions">
        Experience the power of our AI-driven English dictionary. Uncover word
        meanings instantly with our fast search. Dive into practical examples
        that illuminate word usage in context. Enhance your language skills with
        accurate audio pronunciations. Start your vocabulary journey today!
      </WelcomeMessage>
      <WordsOfTheDay prefetch={false} />
    </div>
  </div>
);
