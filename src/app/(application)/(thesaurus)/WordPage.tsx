import { capitalize } from "lodash-es";
import { notFound } from "next/navigation.js";
import { type ReactNode } from "react";
import { SideBar } from "./SideBar.jsx";
import styles from "./WordPage.module.scss";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Title } from "@/app/components/Title.jsx";
import { wordExistenceChecker } from "@/main/edge/word-existence-checker.js";

interface Props {
  word: string;
  pluralTitle: string;
  children: ReactNode;
}

export const WordPage = ({
  word,
  pluralTitle,
  children,
}: Props): JSX.Element => (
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
