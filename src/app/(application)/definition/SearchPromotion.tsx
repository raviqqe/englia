import classNames from "classnames";
import { Caveat } from "next/font/google";
import { HiArrowCircleUp } from "react-icons/hi";
import styles from "./SearchPromotion.module.scss";
import { WordsOfTheDay } from "@/app/components/WordsOfTheDay";

const font = Caveat({ subsets: ["latin"] });

export const SearchPromotion = (): JSX.Element => (
  <div className={classNames(styles.container, font.className)}>
    <HiArrowCircleUp className={styles.icon} />
    <div>
      <p className={styles.description}>
        Start searching words in a search bar! For example
      </p>
      {/* @ts-expect-error server component */}
      <WordsOfTheDay />
    </div>
  </div>
);
