import { useNavigate } from "@remix-run/react";
import { CloseIconButton } from "~/app/components/CloseIconButton.js";

export const CloseButton = (): JSX.Element => {
  const navigate = useNavigate();

  return <CloseIconButton onClick={() => navigate(-1)} />;
};
