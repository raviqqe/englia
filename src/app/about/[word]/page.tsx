import { FeatureSet } from "./FeatureSet";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Pricing } from "./Pricing";
import { Splash } from "./Splash";
import styles from "./page.module.scss";
import { WordFountain } from "@/app/components/client/index";
import { decodeWordSlug } from "@/app/utilities";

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
