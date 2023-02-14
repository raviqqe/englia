import { Caveat } from "@next/font/google";
import classNames from "classnames";
import { HiArrowCircleUp } from "react-icons/hi";
import styles from "./SearchPromotion.module.scss";

const font = Caveat({ subsets: ["latin"] });

export const SearchPromotion = (): JSX.Element => (
  <div className={classNames(styles.container, font.className)}>
    <HiArrowCircleUp className={styles.icon} />
    <p className={styles.description}>
      Start searching a word in a search bar!
    </p>
  </div>
);
