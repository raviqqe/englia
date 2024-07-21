import configuration from "@dictionary/application/configuration";
import classNames from "classnames";
import { Suspense } from "react";
import styles from "./SideBar.module.scss";
import { GoogleAd } from "~/app/components/client/GoogleAd.jsx";
import { FoldableWordDefinitionPreview } from "~/app/components/server/FoldableWordDefinitionPreview.jsx";
import systemStyles from "~/app/system.module.scss";

interface Props {
  word: string;
}

export const SideBar = ({ word }: Props): JSX.Element => (
  <Suspense
    fallback={
      <aside className={classNames(styles.container, systemStyles.loading)}>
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
