import styles from "./Header.module.scss";
import configuration from "@/configuration.json";
import { Teko } from "@next/font/google";
import classNames from "classnames";
import Image from "next/image";

// TODO Dedup this with <Menu />.
const titleFont = Teko({ subsets: ["latin"], weight: "300" });
const logoSize = 32;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <Image
      alt="logo"
      className={styles.logo}
      src="/icon.svg"
      width={logoSize}
      height={logoSize}
    />
    <h1 className={classNames(styles.title, titleFont.className)}>
      {configuration.name}
    </h1>
  </header>
);
