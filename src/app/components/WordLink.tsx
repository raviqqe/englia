import Link from "next/link";
import styles from "./WordLink.module.scss";
import configuration from "@/configuration.json";

interface IProps {
  children: string;
}

export const WordLink = ({ children }: IProps): JSX.Element =>
  configuration.seo.ignoredLinkWords.includes(children) ? (
    <>{children}</>
  ) : (
    <Link className={styles.link} href={`/definition/${children}`}>
      {children}
    </Link>
  );
