import { ReactNode } from "react";
import styles from "./Form.module.scss";

interface Props {
  children: ReactNode;
  onSubmit?: () => void;
}

export const Form = ({ children, onSubmit }: Props): JSX.Element => (
  <form
    className={styles.container}
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit?.();
    }}
  >
    {children}
  </form>
);
