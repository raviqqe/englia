import { type ReactNode } from "react";
import { FeatureSet } from "./FeatureSet";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Pricing } from "./Pricing";
import { Splash } from "./Splash";
import styles from "./layout.module.scss";
import { WordFountain } from "@/app/components/client";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <Splash>{children}</Splash>
    <FeatureSet />
    <Pricing />
    <Footer />
    <div className={styles.background}>
      <WordFountain />
    </div>
  </main>
);
