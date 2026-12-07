import type { JSX } from "react";
import { TbArrowBack } from "react-icons/tb";
import { useNavigate } from "react-router";
import { IconButton } from "~/app/components/IconButton.js";

export const BackButton = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <IconButton label="Go back" onClick={() => navigate(-1)}>
      <TbArrowBack />
    </IconButton>
  );
};
