import { type JSX, type ReactNode } from "react";
import styles from "./SettingItem.module.css";

interface Props {
  children: ReactNode;
  description?: ReactNode;
  status?: ReactNode;
  title: string;
}

export const SettingItem = ({
  children,
  description,
  status,
  title,
}: Props): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.definition}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {status}
      </div>
      {description && <div className={styles.description}>{description}</div>}
    </div>
    <div className={styles.input}>{children}</div>
  </section>
);
