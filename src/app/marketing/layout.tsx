import { type ReactNode } from "react";
import styles from "./layout.module.scss";

interface Props {
  searchParams?: { scale?: string };
  children: ReactNode;
}

export default ({ searchParams, children }: Props): JSX.Element => (
  <main
    className={styles.container}
    style={{ transform: `scale(${searchParams?.scale ?? 1})` }}
  >
    {children}
  </main>
);
