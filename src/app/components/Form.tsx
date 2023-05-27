import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Form.module.scss";

interface Props {
  className?: string;
  title?: ReactNode;
  children: ReactNode;
  buttons?: ReactNode;
  onSubmit?: () => void;
  action?: (data: FormData) => void;
}

export const Form = ({
  className,
  title,
  children,
  buttons,
  onSubmit,
  action,
}: Props): JSX.Element => (
  <form
    action={action}
    className={classNames(styles.container, className)}
    onSubmit={
      onSubmit &&
      ((event) => {
        event.preventDefault();
        onSubmit();
      })
    }
  >
    {title && <h2 className={styles.title}>{title}</h2>}
    {children}
    {buttons && <div className={styles.buttons}>{buttons}</div>}
  </form>
);
