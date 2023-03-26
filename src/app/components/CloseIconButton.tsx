import { IconButton } from "./IconButton";
import { CloseIcon } from "./icons";

interface Props {
  onClick: () => void;
}

export const CloseIconButton = (props: Props): JSX.Element => (
  <IconButton label="Close" {...props}>
    <CloseIcon />
  </IconButton>
);
