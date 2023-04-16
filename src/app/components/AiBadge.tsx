import { AiIcon } from "./icons";

interface Props {
  className?: string;
}

export const AiBadge = ({ className }: Props): JSX.Element => (
  <div>
    <AiIcon /> AI
  </div>
);
