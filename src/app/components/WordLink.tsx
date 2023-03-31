import Link from "next/link";
import { buildDefinitionUrl } from "../utilities";
import styles from "./WordLink.module.scss";
import configuration from "@/configuration.json";

const ignoredWords = new Set([
  ...configuration.commonWords,
  ...configuration.seo.ignoredLinkWords,
]);

interface Props {
  currentWord: string;
  children: string;
}

export const WordLink = ({ currentWord, children }: Props): JSX.Element =>
  ignoredWords.has(children.toLowerCase()) ||
  children.toLowerCase() === currentWord ? (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>{children}</>
  ) : (
    <Link className={styles.link} href={buildDefinitionUrl(children)}>
      {children}
    </Link>
  );
