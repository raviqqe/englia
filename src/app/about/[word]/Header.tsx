import Image from "next/image";
import { AppLink } from "./AppLink";
import styles from "./Header.module.scss";
import { ApplicationName } from "@/app/components";

const logoSize = 48;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <div className={styles.titleContainer}>
        <Image alt="logo" height={logoSize} src="/icon.svg" width={logoSize} />
        <h1 className={styles.title}>
          <ApplicationName />
        </h1>
      </div>
      <div className={styles.links}>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
      </div>
    </div>
    <AppLink />
  </header>
);
