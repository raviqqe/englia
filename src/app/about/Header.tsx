import styles from "./Header.module.scss";
import Image from "next/image";
import { ApplicationName } from "../components/ApplicationName";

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
    <h1 className={styles.title}>
      <ApplicationName />
    </h1>
  </header>
);
