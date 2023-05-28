import { type ReactNode } from "react";
import styles from "./Select.module.scss";

interface Props {
  id: string;
  children: ReactNode;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export const Select = ({
  id,
  children,
  onChange,
  ...props
}: Props): JSX.Element => (
  <select
    {...props}
    className={styles.container}
    id={id}
    name={id}
    onChange={onChange && ((event) => onChange(event.currentTarget.value))}
  >
    {children}
  </select>
);
