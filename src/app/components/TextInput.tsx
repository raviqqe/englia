import styles from "./TextInput.module.scss";

interface Props {
  id: string;
  onChange: (text: string) => void;
}

export const TextInput = ({ id, onChange }: Props): JSX.Element => (
  <input
    className={styles.input}
    id={id}
    onChange={(event) => onChange(event.currentTarget.value ?? "")}
  />
);
