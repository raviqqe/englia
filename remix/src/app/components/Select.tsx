import { type JSX, type SelectHTMLAttributes } from "react";
import styles from "./Select.module.css";

interface Props
  extends Pick<
    SelectHTMLAttributes<HTMLSelectElement>,
    "children" | "defaultValue" | "disabled" | "value"
  > {
  id: string;
  onChange?: (value: string) => void;
}

export const Select = ({
  children,
  id,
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
