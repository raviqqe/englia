import { type SelectHTMLAttributes } from "react";
import styles from "./Select.module.scss";

interface Props
  extends Pick<
    SelectHTMLAttributes<HTMLSelectElement>,
    "children" | "defaultValue" | "disabled" | "value"
  > {
  id: string;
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
