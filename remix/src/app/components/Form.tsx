import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import { Form as Component } from "react-router";
import styles from "./Form.module.css";

interface Props {
  buttons?: ReactNode;
  children: ReactNode;
  className?: string;
  onSubmit?: () => void;
  title?: ReactNode;
}

export const Form = ({
  buttons,
  children,
  className,
  onSubmit,
  title,
}: Props): JSX.Element => (
  <Component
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
  </Component>
);
