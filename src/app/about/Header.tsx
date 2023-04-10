import Link from "next/link";
import { AppLink } from "./AppLink";
import styles from "./Header.module.scss";
import { ApplicationName, Image } from "@/app/components";

const logoSize = 42;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} href="/about">
        <Image
          alt="Logo"
          className={styles.icon}
          height={logoSize}
          src="/icon.svg"
          width={logoSize}
        />
        <h1 className={styles.title}>
          <ApplicationName />
        </h1>
      </Link>
      <div className={styles.links}>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
      </div>
    </div>
    <AppLink />
  </header>
);
