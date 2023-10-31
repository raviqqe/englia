import styles from "./SideBar.module.scss";
import { GoogleAd } from "@/app/components/client/GoogleAd.js";
import { WordDefinitionPreview } from "@/app/components/server/WordDefinitionPreview.js";

interface Props {
  word: string;
}

export const SideBar = ({ word }: Props): JSX.Element => (
  <aside className={styles.container}>
    <WordDefinitionPreview
      descriptionFull
      title={<p className={styles.previewTitle}>Learn more...</p>}
      word={word}
    />
    <GoogleAd className={styles.ad} />
  </aside>
);
