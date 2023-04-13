import { type ReactNode } from "react";
import styles from "./Form.module.scss";

interface Props {
  children: ReactNode;
  buttons?: ReactNode;
  onSubmit?: () => void;
}

export const Form = ({ children, buttons, onSubmit }: Props): JSX.Element => (
  <form
    className={styles.container}
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit?.();
    }}
  >
    {children}
    {buttons && <div className={styles.buttons}>{buttons}</div>}
  </form>
);
