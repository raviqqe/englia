import type { JSX } from "react";
import { FlatButton } from "./FlatButton.js";
import { PillIcon } from "./icons/PillIcon.js";
import { PreviewIcon } from "./icons/PreviewIcon.js";

interface Props {
  onChange: (preview: boolean) => void;
  preview: boolean;
}

export const PreviewFlatButton = ({
  onChange,
  preview,
}: Props): JSX.Element => (
  <FlatButton
    icon={preview ? <PillIcon /> : <PreviewIcon />}
    onClick={() => onChange(!preview)}
  >
    {preview ? "Pill" : "Preview"} mode
  </FlatButton>
);
