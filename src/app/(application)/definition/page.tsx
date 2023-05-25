import { type Metadata } from "next";
import { SearchPromotion } from "./SearchPromotion.js";
import styles from "./page.module.scss";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay.js";
import { Title } from "@/app/components.js";
import { createTitle } from "@/app/utilities.js";

export const runtime = "edge";

export const revalidate = 86400; // 1 day

export const metadata: Metadata = {
  title: createTitle("Word Definitions"),
};

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title>Word Definitions</Title>
    <div className={styles.content}>
      <SearchPromotion className={styles.promotion} />
      {/* @ts-expect-error server component */}
      <WordsOfTheDay className={styles.words} prefetch={false} />
    </div>
  </div>
);
