import styles from "./TextInput.module.scss";

interface Props {
  id: string;
  list?: string;
  defaultValue?: string;
  value?: string;
  placeholder?: string;
  required?: boolean;
  onChange?: (text: string) => void;
}

export const TextInput = ({ id, onChange, ...props }: Props): JSX.Element => (
  <input
    {...props}
    className={styles.container}
    id={id}
    name={id}
    onChange={onChange && ((event) => onChange(event.currentTarget.value))}
  />
);
