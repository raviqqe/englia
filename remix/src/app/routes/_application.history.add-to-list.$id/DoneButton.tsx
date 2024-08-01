import { useNavigate } from "@remix-run/react";
import { Button } from "~/app/components/Button.js";

export const DoneButton = (): JSX.Element => {
  const navigate = useNavigate();

  return <Button onClick={() => navigate(-1)}>Done</Button>;
};
