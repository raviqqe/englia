import Image from "next/image";
import { ApplicationName } from "../components/ApplicationName";
import { AppLink } from "./AppLink";
import styles from "./Header.module.scss";

const logoSize = 32;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.titleContainer}>
      <Image alt="logo" height={logoSize} src="/icon.svg" width={logoSize} />
      <h1 className={styles.title}>
        <ApplicationName />
      </h1>
    </div>
    <AppLink />
  </header>
);
