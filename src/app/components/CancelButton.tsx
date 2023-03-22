import { Button } from "./Button";
import { CloseIcon } from "./icons";

interface Props {
  disabled?: boolean;
  onClick: () => void;
}

export const CancelButton = (props: Props): JSX.Element => (
  <Button icon={<CloseIcon />} theme="secondary" {...props}>
    Cancel
  </Button>
);
