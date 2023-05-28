import { type InputHTMLAttributes } from "react";
import styles from "./TextInput.module.scss";

interface Props
  extends Pick<
    InputHTMLAttributes<HTMLInputElement>,
    | "defaultValue"
    | "id"
    | "list"
    | "maxLength"
    | "minLength"
    | "placeholder"
    | "required"
    | "value"
  > {
  id: string;
  onChange?: (text: string) => void;
}

export const TextInput = ({ id, onChange, ...props }: Props): JSX.Element => (
  <input
    {...props}
    autoCapitalize="none"
    className={styles.container}
    id={id}
    name={id}
    onChange={onChange && ((event) => onChange(event.currentTarget.value))}
    spellCheck={true}
  />
);
