import { type ReactNode } from "react";
import { FeatureSet } from "./FeatureSet.jsx";
import { Footer } from "./Footer.jsx";
import { Header } from "./Header.jsx";
import { Pricing } from "./Pricing.jsx";
import { Splash } from "./Splash.jsx";
import styles from "./layout.module.scss";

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
