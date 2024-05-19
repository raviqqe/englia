import { Button } from "./Button.jsx";
import { CloseIcon } from "./icons/CloseIcon.jsx";

interface Props {
  disabled?: boolean;
  onClick: () => void;
}

export const CloseButton = (props: Props): JSX.Element => (
  <Button icon={<CloseIcon />} theme="secondary" {...props}>
    Close
  </Button>
);
