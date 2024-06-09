import { IconButton } from "./IconButton.jsx";
import { CloseIcon } from "./icons/CloseIcon.jsx";

interface Props {
  onClick: () => void;
}

export const CloseIconButton = (props: Props): JSX.Element => (
  <IconButton label="Close" {...props}>
    <CloseIcon />
  </IconButton>
);
