import Image from "next/image";
import Link from "next/link";
import { AppLink } from "./AppLink";
import styles from "./Header.module.scss";
import { ApplicationName } from "@/app/components";

const logoSize = 36;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} href="/about">
        <Image
          alt="logo"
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
