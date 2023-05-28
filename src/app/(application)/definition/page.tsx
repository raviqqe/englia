import { type Metadata } from "next";
import { SearchPromotion } from "./SearchPromotion.jsx";
import styles from "./page.module.scss";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay.jsx";
import { Title } from "@/app/components.js";
import { createTitle } from "@/app/utilities.js";
import configuration from "@/configuration.json";

export const runtime = "edge";

export const revalidate = configuration.wordsOfTheDay.revalidationAge;

export const metadata: Metadata = {
  title: createTitle("Word Definitions"),
};

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title>Word Definitions</Title>
    <div className={styles.content}>
      <SearchPromotion className={styles.promotion} />
      {/* @ts-expect-error server component */}
      <WordsOfTheDay prefetch={false} />
    </div>
  </div>
);
