import { Message } from "./Message";

interface IProps {
  word: string;
}

export const WordNotFoundMessage = ({ word }: IProps): JSX.Element => (
  <Message>&quot;{word}&quot; is not found in our dictionary.</Message>
);
