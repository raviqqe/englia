import { FeatureSet } from "./FeatureSet";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Pricing } from "./Pricing";
import { Splash } from "./Splash";
import styles from "./layout.module.scss";
import { WordFountain } from "@/app/components/client";
import { decodeWordSlug } from "@/app/utilities";

// This is never rendered on clients.
const defaultWord = "a";

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => {
  return (
    <main className={styles.container}>
      <Header />
      <Splash word={decodeWordSlug(word, defaultWord)} />
      <FeatureSet />
      <Pricing />
      <Footer />
      <div className={styles.background}>
        <WordFountain />
      </div>
    </main>
  );
};
