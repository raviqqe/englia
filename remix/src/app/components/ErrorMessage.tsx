import type { JSX } from "react";
import { Message } from "./Message.js";

interface Props {
  error: unknown;
}

export const ErrorMessage = ({ error }: Props): JSX.Element => (
  <Message>
    {error instanceof Error
      ? error.message
      : "Failed to show the page. Please retry later."}
  </Message>
);
