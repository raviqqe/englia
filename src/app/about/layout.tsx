import { type ReactNode } from "react";
import { FeatureSet } from "./FeatureSet";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Pricing } from "./Pricing";
import { Splash } from "./Splash";
import styles from "./layout.module.scss";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <div className={styles.content}>
      <Splash>{children}</Splash>
      <FeatureSet />
      <Pricing />
      <Footer />
    </div>
  </main>
);
