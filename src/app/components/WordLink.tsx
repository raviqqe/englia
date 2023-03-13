import Link from "next/link";
import styles from "./WordLink.module.scss";
import configuration from "@/configuration.json";
import { buildDefinitionUrl } from "../utilities";

const ignoredWords = new Set([
  ...configuration.commonWords,
  ...configuration.seo.ignoredLinkWords,
]);

interface IProps {
  children: string;
}

export const WordLink = ({ children }: IProps): JSX.Element =>
  ignoredWords.has(children.toLowerCase()) ? (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>{children}</>
  ) : (
    <Link className={styles.link} href={buildDefinitionUrl(children)}>
      {children}
    </Link>
  );
