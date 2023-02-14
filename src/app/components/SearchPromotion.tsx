import { Caveat } from "@next/font/google";
import classNames from "classnames";
import styles from "./SearchPromotion.module.scss";

const font = Caveat({ subsets: ["latin"] });

export const SearchPromotion = (): JSX.Element => (
  <p className={classNames(styles.container, font.className)}>
    Start searching a word in a search bar!
  </p>
);
