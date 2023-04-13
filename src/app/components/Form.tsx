import { type ReactNode } from "react";
import styles from "./Form.module.scss";

interface Props {
  title: ReactNode;
  children: ReactNode;
  buttons?: ReactNode;
  onSubmit?: () => void;
}

export const Form = ({
  title,
  children,
  buttons,
  onSubmit,
}: Props): JSX.Element => (
  <form
    className={styles.container}
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit?.();
    }}
  >
    <h2 className={styles.title}>{title}</h2>
    {children}
    {buttons && <div className={styles.buttons}>{buttons}</div>}
  </form>
);
