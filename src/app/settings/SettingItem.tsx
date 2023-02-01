import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./SettingItem.module.scss";

interface IProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export const SettingItem = ({
  title,
  description,
  children,
}: IProps): JSX.Element => (
  <section className={styles.container}>
    <div className={styles.definition}>
      <h2 className={classNames(styles.title)}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
    <div className={styles.input}>{children}</div>
  </section>
);
