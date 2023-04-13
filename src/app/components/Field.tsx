import { type ReactNode } from "react";
import { Description } from "./Field/Description";
import styles from "./Field.module.scss";

interface Props {
  label: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}

export const Field = ({ label, description, children }: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.definition}>
      {label}
      {description && <Description>{description}</Description>}
    </div>
    {children}
  </div>
);
