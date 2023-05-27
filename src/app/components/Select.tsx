import { ReactNode } from "react";
import styles from "./Select.module.scss";

interface Props {
  id: string;
  children: ReactNode;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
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
    onChange={
      onChange && ((event) => onChange(event?.currentTarget.value ?? ""))
    }
  >
    {children}
  </select>
);
