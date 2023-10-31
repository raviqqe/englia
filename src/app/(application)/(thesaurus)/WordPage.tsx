import { capitalize } from "lodash-es";
import { type ReactNode } from "react";
import { SideBar } from "./SideBar.jsx";
import styles from "./WordPage.module.scss";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Title } from "@/app/components/Title.jsx";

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
      <Title badge={<AiBadge />}>
        {capitalize(pluralTitle)} of "{word}"
      </Title>
      {children}
    </div>
    <SideBar word={word} />
  </>
);
