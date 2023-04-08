import { ReactNode } from "react";
import styles from "./BooelanStatus.module.scss";

interface Props {
  icon: ReactNode;
  enabled: boolean;
  enabledTitle: ReactNode;
  disabledTitle: ReactNode;
}

export const BooleanStatus = ({
  icon,
  enabled,
  enabledTitle,
  disabledTitle,
}: Props): JSX.Element => (
  <div className={styles.container}>
    {enabled ? (
      <>
        {icon}
        {enabledTitle}
      </>
    ) : (
      <>
        {icon}
        {disabledTitle}
      </>
    )}
  </div>
);
