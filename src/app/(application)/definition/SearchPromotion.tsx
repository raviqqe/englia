import classNames from "classnames";
import { Caveat } from "next/font/google";
import { HiArrowCircleUp } from "react-icons/hi";
import styles from "./SearchPromotion.module.scss";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay";

const font = Caveat({ subsets: ["latin"] });

export const SearchPromotion = (): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.content}>
      <HiArrowCircleUp className={styles.icon} />
      <p className={classNames(styles.description, font.className)}>
        Start searching words in a search bar!
      </p>
    </div>
    {/* @ts-expect-error server component */}
    <WordsOfTheDay className={styles.words} />
  </div>
);
