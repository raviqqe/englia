interface IProps {
  word: string;
  description: string;
}

export const Flashcard = ({ word, description }: IProps): JSX.Element => (
  <div>
    {word}
    <br />
    {description}
  </div>
);
