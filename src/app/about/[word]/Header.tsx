import defaultImage from "next/image.js";
import defaultLink from "next/link.js";
import { AppLink } from "./AppLink.js";
import styles from "./Header.module.scss";
import { ApplicationName } from "@/app/components/index.js";
import { defaultImport } from "default-import";

const Image = defaultImport(defaultImage);
const Link = defaultImport(defaultLink);

const logoSize = 48;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} href="/about">
        <Image
          alt="logo"
          height={logoSize}
          src="/light-icon.svg"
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
