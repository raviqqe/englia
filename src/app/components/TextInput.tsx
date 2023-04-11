import styles from "./TextInput.module.scss";

interface Props {
  id: string;
  value?: string;
  onChange: (text: string) => void;
}

export const TextInput = ({ id, value, onChange }: Props): JSX.Element => (
  <input
    className={styles.input}
    id={id}
    onChange={(event) => onChange(event.currentTarget.value)}
    value={value}
  />
);
