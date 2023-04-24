import { type ReactNode } from "react";
import styles from "./SettingItem.module.scss.js";

interface Props {
  title: string;
  status?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}

export const SettingItem = ({
  title,
  status,
  description,
  children,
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
