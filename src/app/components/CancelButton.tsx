import { Button } from "./Button.js";
import { CloseIcon } from "./icons/index.js";

interface IProps {
  disabled?: boolean;
  onClick: () => void;
}

export const CancelButton = (props: IProps): JSX.Element => (
  <Button icon={<CloseIcon />} theme="secondary" {...props}>
    Cancel
  </Button>
);
