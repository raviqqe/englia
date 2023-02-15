import { Features } from "./Features";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Pricing } from "./Pricing";
import { Splash } from "./Splash";
import styles from "./page.module.scss";

export default (): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <Splash />
    <Features />
    <Pricing />
    <Footer />
  </main>
);
