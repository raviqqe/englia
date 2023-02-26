import { ReactNode } from "react";
import styles from "./MenuBox.module.scss";

interface IProps {
  children: ReactNode;
  onMouseLeave?: () => void;
}

export const MenuBox = ({ children, onMouseLeave }: IProps): JSX.Element => {
  return (
    <div className={styles.container} onMouseLeave={onMouseLeave}>
      {children}
    </div>
  );
};
