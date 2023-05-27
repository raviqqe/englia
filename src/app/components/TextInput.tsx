import styles from "./TextInput.module.scss";

interface Props {
  id: string;
  list?: string;
  value?: string;
  placeholder?: string;
  onChange?: (text: string) => void;
}

export const TextInput = ({ onChange, ...props }: Props): JSX.Element => (
  <input
    {...props}
    className={styles.input}
    onChange={onChange && ((event) => onChange(event.currentTarget.value))}
  />
);
