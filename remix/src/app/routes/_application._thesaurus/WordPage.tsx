import { capitalize } from "@raviqqe/loscore";
import { type ReactNode } from "react";
import { SideBar } from "./SideBar.js";
import styles from "./WordPage.module.scss";
import { AiBadge } from "~/app/components/AiBadge.js";
import { Title } from "~/app/components/Title.js";
import { ShareButton } from "~/app/components/client/ShareButton.js";

interface Props {
  word: string;
  pluralTitle: string;
  children: ReactNode;
}

export const WordPage = async ({
  word,
  pluralTitle,
  children,
}: Props): Promise<JSX.Element> => (
  <>
    <div className={styles.container}>
      <div className={styles.titleContainer}>
        <Title badge={<AiBadge />}>
          {capitalize(pluralTitle)} of "{word}"
        </Title>
        <ShareButton />
      </div>
      {children}
    </div>
    <SideBar word={word} />
  </>
);
