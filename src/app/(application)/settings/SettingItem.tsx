import { ReactNode } from "react";
import styles from "./SettingItem.module.scss";

interface IProps {
  title: string;
  description?: ReactNode;
  children: ReactNode;
}

export const SettingItem = ({
  title,
  description,
  children,
}: IProps): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.definition}>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
    <div className={styles.input}>{children}</div>
  </section>
);
