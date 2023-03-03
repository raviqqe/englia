import { FeatureSet } from "./FeatureSet.js";
import { Footer } from "./Footer.js";
import { Header } from "./Header.js";
import { Pricing } from "./Pricing.js";
import { Splash } from "./Splash.js";
import styles from "./page.module.scss";
import { WordFountain } from "@/app/components/client/index.js";
import { decodeWordSlug } from "@/app/utilities.js";

// This is never rendered on clients.
const defaultWord = "a";

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => {
  word = decodeWordSlug(word, defaultWord);

  return (
    <main className={styles.container}>
      <Header />
      <Splash word={word} />
      <FeatureSet />
      <Pricing />
      <Footer />
      <div className={styles.background}>
        <WordFountain />
      </div>
    </main>
  );
};
