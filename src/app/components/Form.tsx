import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Form.module.scss.js";

interface Props {
  className?: string;
  title?: ReactNode;
  children: ReactNode;
  buttons?: ReactNode;
  onSubmit?: () => void;
}

export const Form = ({
  className,
  title,
  children,
  buttons,
  onSubmit,
}: Props): JSX.Element => (
  <form
    className={classNames(styles.container, className)}
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit?.();
    }}
  >
    {title && <h2 className={styles.title}>{title}</h2>}
    {children}
    {buttons && <div className={styles.buttons}>{buttons}</div>}
  </form>
);
