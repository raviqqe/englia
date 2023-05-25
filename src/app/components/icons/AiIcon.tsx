import { AiFillRobot } from "react-icons/ai/index.esm.js";

interface Props {
  className?: string;
}

export const AiIcon = ({ className }: Props): JSX.Element => (
  <AiFillRobot className={className} />
);
