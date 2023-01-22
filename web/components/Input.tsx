interface IProps {
  value: string;
  onChange: (text: string) => void;
}

export const Input = ({ value, onChange }: IProps): JSX.Element => (
  <input
    type="text"
    autoFocus={true}
    value={value}
    onChange={(event) => onChange(event.target.value.replace(/\s/g, ""))}
  />
);
