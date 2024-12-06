import { type JSX, type ReactNode } from "react";
import styles from "./Field.module.scss";
import { InformationButton } from "./InformationButton.js";

interface Props {
  children: ReactNode;
  description?: ReactNode;
  label: ReactNode;
}

export const Field = ({ children, description, label }: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.label}>
      {label}
      {description && <InformationButton>{description}</InformationButton>}
    </div>
    {children}
  </div>
);
