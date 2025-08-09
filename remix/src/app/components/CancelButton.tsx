import type { JSX } from "react";
import { Button } from "./Button.js";
import { CloseIcon } from "./icons/CloseIcon.js";

interface Props {
  disabled?: boolean;
  onClick: () => void;
}

export const CancelButton = (props: Props): JSX.Element => (
  <Button icon={<CloseIcon />} theme="secondary" {...props}>
    Cancel
  </Button>
);
