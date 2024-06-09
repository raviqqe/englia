import classNames from "classnames";
import { Suspense } from "react";
import configuration from "../../../configuration.json";
import systemStyles from "../../system.module.css";
import styles from "./SideBar.module.css";
import { GoogleAd } from "@/app/components/client/GoogleAd.jsx";
import { FoldableWordDefinitionPreview } from "@/app/components/server/FoldableWordDefinitionPreview.jsx";

interface Props {
  word: string;
}

export const SideBar = ({ word }: Props): JSX.Element => (
  <Suspense
    fallback={
      <aside className={classNames(styles.preview, systemStyles.loading)}>
        <FoldableWordDefinitionPreview
          title={<span className={styles.previewTitle}>Learn more...</span>}
          word={configuration.loaderWord}
        />
      </aside>
    }
  >
    <aside className={styles.preview}>
      <FoldableWordDefinitionPreview
        title={<span className={styles.previewTitle}>Learn more...</span>}
        word={word}
      />
    </aside>
    <GoogleAd className={styles.ad} />
  </Suspense>
);
