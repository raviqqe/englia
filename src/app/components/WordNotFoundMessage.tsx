import { Message } from "./Message.jsx";

interface Props {
  word: string;
}

export const WordNotFoundMessage = ({ word }: Props): JSX.Element => (
  <Message>&quot;{word}&quot; is not found in our dictionary.</Message>
);
