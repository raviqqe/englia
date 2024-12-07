import { JSX } from "react";
import { PreviewIcon } from "../icons/PreviewIcon";
import { PillIcon } from "../icons/PillIcon";
import { FlatButton } from "../FlatButton";

interface Props {
  preview: boolean;
  onChange: (preview: boolean) => void;
}

export const PreviewFlatButton = ({
  preview,
  onChange,
}: Props): JSX.Element => (
  <FlatButton
    icon={preview ? <PillIcon /> : <PreviewIcon />}
    onClick={() => onChange(!preview)}
  >
    {preview ? "Pill" : "Preview"} mode
  </FlatButton>
);
