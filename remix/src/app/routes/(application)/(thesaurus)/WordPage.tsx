import { capitalize } from "@raviqqe/loscore";
import { type ReactNode } from "react";
import { NotFound } from "./NotFound.jsx";
import { SideBar } from "./SideBar.jsx";
import styles from "./WordPage.module.scss";
import { AiBadge } from "~/app/components/AiBadge.jsx";
import { Title } from "~/app/components/Title.jsx";
import { ShareButton } from "~/app/components/client/ShareButton.jsx";
import { wordExistenceChecker } from "~/main/edge/word-existence-checker.js";

interface Props {
  word: string;
  pluralTitle: string;
  children: ReactNode;
}

export const WordPage = async ({
  word,
  pluralTitle,
  children,
}: Props): Promise<JSX.Element> =>
  (await wordExistenceChecker.check(word)) ? (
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
  ) : (
    <NotFound />
  );
