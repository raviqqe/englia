import { Message } from "./Message.jsx";

export const ErrorMessage = ({ error }: Props): JSX.Element => (
  <Message>
    {error instanceof Error ? error.message : "Failed to show the page "}
  </Message>
);
