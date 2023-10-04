import { type ReactNode } from "react";
import styles from "./WordLayout.module.scss";
import { GoogleAd, SearchBar } from "@/app/components/client.js";

interface Props {
  basePath: string;
  children: ReactNode;
}

export default ({ basePath, children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath={basePath} className={styles.searchBar} />
    {children}
    <GoogleAd className={styles.ad} />
  </main>
);
