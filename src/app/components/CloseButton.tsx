import { Button } from "./Button";
import { CloseIcon } from "./icons";

interface Props {
  disabled?: boolean;
  onClick: () => void;
}

export const CloseButton = (props: Props): JSX.Element => (
  <Button icon={<CloseIcon />} theme="secondary" {...props}>
    Close
  </Button>
);
