import { Message } from "./Message.js";

interface Props {
  word: string;
}

export const WordNotFoundMessage = ({ word }: Props): JSX.Element => (
  <Message>&quot;{word}&quot; is not found in our dictionary.</Message>
);
