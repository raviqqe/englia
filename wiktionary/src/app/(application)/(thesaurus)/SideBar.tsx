import styles from "./SideBar.module.css";
import { GoogleAd } from "@/app/components/client/GoogleAd.jsx";
import { WordDefinitionPreview } from "@/app/components/server/WordDefinitionPreview.jsx";

interface Props {
  word: string;
}

export const SideBar = ({ word }: Props): JSX.Element => (
  <>
    <aside className={styles.preview}>
      <WordDefinitionPreview
        descriptionFull
        foldable
        title={<span className={styles.previewTitle}>Learn more...</span>}
        word={word}
      />
    </aside>
    <GoogleAd className={styles.ad} />
  </>
);
