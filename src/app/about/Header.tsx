import styles from "./Header.module.scss";
import configuration from "@/configuration.json";
import { Teko } from "@next/font/google";
import classNames from "classnames";

// TODO Dedup this with <Menu />.
const titleFont = Teko({ subsets: ["latin"], weight: "300" });

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <h1 className={classNames(styles.title, titleFont.className)}>
      {configuration.name}
    </h1>
  </header>
);
