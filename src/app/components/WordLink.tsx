import Link from "next/link";
import styles from "./WordLink.module.scss";
import configuration from "@/configuration.json";

const ignoredWords = new Set([
  ...configuration.commonWords,
  ...configuration.seo.ignoredLinkWords,
]);

interface IProps {
  children: string;
}

export const WordLink = ({ children }: IProps): JSX.Element =>
  ignoredWords.has(children.toLowerCase()) ? (
    <>{children}</>
  ) : (
    <Link className={styles.link} href={`/definition/${children}`}>
      {children}
    </Link>
  );
