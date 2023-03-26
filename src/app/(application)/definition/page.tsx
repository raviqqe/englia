import { type Metadata } from "next";
import { SearchPromotion } from "./SearchPromotion";
import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title>Definitions</Title>
    <div className={styles.content}>
      <SearchPromotion className={styles.promotion} />
      {/* @ts-expect-error server component */}
      <WordsOfTheDay className={styles.words} />
    </div>
  </div>
);
