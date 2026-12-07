import type { JSX } from "react";
import { IconButton } from "./IconButton.js";
import { CloseIcon } from "./icons/CloseIcon.js";

interface Props {
  onClick: () => void;
}

export const CloseIconButton = (props: Props): JSX.Element => (
  <IconButton label="Close" {...props}>
    <CloseIcon />
  </IconButton>
);
