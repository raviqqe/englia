import configuration from "@dictionary/application/configuration";
import classNames from "classnames";
import { type JSX, Suspense } from "react";
import styles from "./SideBar.module.scss";
import { FoldableWordDefinitionPreview } from "~/app/components/client/FoldableWordDefinitionPreview.js";
import { GoogleAd } from "~/app/components/client/GoogleAd.js";
import utilityStyles from "~/app/utility.module.css";

interface Props {
  word: string;
}

export const SideBar = ({ word }: Props): JSX.Element => (
  <Suspense
    fallback={
      <aside className={classNames(styles.container, utilityStyles.loading)}>
        <FoldableWordDefinitionPreview word={configuration.loaderWord} />
      </aside>
    }
  >
    <aside className={styles.container}>
      <FoldableWordDefinitionPreview word={word} />
      <GoogleAd />
    </aside>
  </Suspense>
);
