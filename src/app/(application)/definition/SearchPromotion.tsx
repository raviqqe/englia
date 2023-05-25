import classNames from "classnames";
import { Caveat } from "next/font/google";
import { HiArrowCircleUp } from "react-icons/hi/index.esm.js";
import styles from "./SearchPromotion.module.scss";

const font = Caveat({ subsets: ["latin"] });

interface Props {
  className?: string;
}

export const SearchPromotion = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <HiArrowCircleUp className={styles.icon} />
    <p className={classNames(styles.description, font.className)}>
      Start searching words in a search bar!
    </p>
  </div>
);
