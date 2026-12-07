import type { JSX } from "react";
import { useNavigate } from "react-router";
import { CloseIconButton } from "~/app/components/CloseIconButton.js";

export const CloseButton = (): JSX.Element => {
  const navigate = useNavigate();

  return <CloseIconButton onClick={() => navigate(-1)} />;
};
