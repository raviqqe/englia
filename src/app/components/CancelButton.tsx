import { Button } from "./Button";
import { CloseIcon } from "./icons/index";

interface IProps {
  disabled?: boolean;
  onClick: () => void;
}

export const CancelButton = (props: IProps): JSX.Element => (
  <Button icon={<CloseIcon />} theme="secondary" {...props}>
    Cancel
  </Button>
);
