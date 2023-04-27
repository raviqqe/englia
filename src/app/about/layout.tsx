import { type Metadata } from "next";
import { type ReactNode } from "react";
import { buildCanonicalUrl } from "../utilities";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Splash } from "./Splash";
import styles from "./layout.module.scss";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/about"),
  },
};

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <Splash>{children}</Splash>
    <Footer />
  </main>
);
