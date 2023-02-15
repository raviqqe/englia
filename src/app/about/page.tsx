import { Features } from "./Features";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PremiumPlan } from "./PremiumPlan";
import { Splash } from "./Splash";
import styles from "./page.module.scss";

export default (): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <Splash />
    <Features />
    <PremiumPlan />
    <Footer />
  </main>
);
