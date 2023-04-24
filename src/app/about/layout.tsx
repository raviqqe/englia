import { type ReactNode } from "react";
import { FeatureSet } from "./FeatureSet.js";
import { Footer } from "./Footer.js";
import { Header } from "./Header.js";
import { Pricing } from "./Pricing.js";
import { Splash } from "./Splash.js";
import styles from "./layout.module.scss.js";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <Splash>{children}</Splash>
    <FeatureSet />
    <Pricing />
    <Footer />
  </main>
);
