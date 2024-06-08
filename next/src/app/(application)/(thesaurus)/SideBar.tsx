import styles from "./SideBar.module.css";
import { GoogleAd } from "@/app/components/client/GoogleAd.jsx";
import { WordDefinitionPreview } from "@/app/components/server/WordDefinitionPreview.jsx";
import classNames from "classnames/bind";

const classes = classNames.bind(styles);

interface Props {
  word: string;
}

export const SideBar = ({ word }: Props): JSX.Element => (
  <>
    <aside className={classes("container")}>
      <WordDefinitionPreview
        descriptionFull
        title={<p className={styles.previewTitle}>Learn more...</p>}
        word={word}
      />
    </aside>
    <aside className={styles.container}>
      <GoogleAd />
    </aside>
  </>
);
