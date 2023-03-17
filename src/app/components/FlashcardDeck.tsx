import { Flashcard } from "./Flashcard";

interface IProps {
  word: string;
  onNext: () => void;
}

export const FlashcardDeck = ({ word }: IProps): JSX.Element => {
  return <Flashcard word={word} definition={"bar"} />;
};
