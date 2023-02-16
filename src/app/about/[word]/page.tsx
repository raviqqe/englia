import { FeatureSet } from "./FeatureSet";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Pricing } from "./Pricing";
import { Splash } from "./Splash";
import styles from "./page.module.scss";

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => (
  <main className={styles.container}>
    <Header />
    <Splash word={word} />
    <FeatureSet />
    <Pricing />
    <Footer />
  </main>
);
