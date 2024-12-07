import { type JSX } from "react";
import { FlatButton } from "../FlatButton";
import { PillIcon } from "../icons/PillIcon";
import { PreviewIcon } from "../icons/PreviewIcon";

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
