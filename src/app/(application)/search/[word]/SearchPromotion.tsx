import classNames from "classnames";
import { Caveat } from "next/font/google";
import { HiArrowCircleUp } from "react-icons/hi/index.js";
import styles from "./SearchPromotion.module.scss";

const font = Caveat({ subsets: ["latin"] });

export const SearchPromotion = (): JSX.Element => (
  <div className={classNames(styles.container, font.className)}>
    <HiArrowCircleUp className={styles.icon} />
    <p className={styles.description}>Start searching words in a search bar!</p>
  </div>
);
