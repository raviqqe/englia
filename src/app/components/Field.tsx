import { type ReactNode } from "react";
import styles from "./Field.module.scss.js";
import { InformationButton } from "./InformationButton.js";

interface Props {
  label: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}

export const Field = ({ label, description, children }: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.label}>
      {label}
      {description && <InformationButton>{description}</InformationButton>}
    </div>
    {children}
  </div>
);
