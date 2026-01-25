import configuration from "@dictionary/application/configuration";
import classNames from "classnames";
import { type JSX, Suspense } from "react";
import { Advertisement } from "~/app/components/Advertisement.js";
import { FoldableWordDefinitionPreview } from "~/app/components/client/FoldableWordDefinitionPreview.js";
import utilityStyles from "~/app/utility.module.css";
import styles from "./SideBar.module.scss";

interface Props {
  word: string;
}

export const SideBar = ({ word }: Props): JSX.Element => (
  <Suspense
    fallback={
      <aside className={classNames(styles.root, utilityStyles.loading)}>
        <FoldableWordDefinitionPreview word={configuration.loaderWord} />
      </aside>
    }
  >
    <aside className={styles.root}>
      <FoldableWordDefinitionPreview word={word} />
      <Advertisement />
    </aside>
  </Suspense>
);
