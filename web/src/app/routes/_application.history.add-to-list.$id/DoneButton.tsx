import type { JSX } from "react";
import { useNavigate } from "react-router";
import { Button } from "~/app/components/Button.js";

export const DoneButton = (): JSX.Element => {
  const navigate = useNavigate();

  return <Button onClick={() => navigate(-1)}>Done</Button>;
};
