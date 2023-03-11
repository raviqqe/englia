import classNames from "classnames";
import { Caveat } from "next/font/google";
import { HiArrowCircleUp } from "react-icons/hi";
import styles from "./SearchPromotion.module.scss";

const font = Caveat({ subsets: ["latin"] });

interface IProps {
  className?: string;
}

export const SearchPromotion = ({ className }: IProps): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <HiArrowCircleUp className={styles.icon} />
    <p className={classNames(styles.description, font.className)}>
      Start searching words in a search bar!
    </p>
  </div>
);
