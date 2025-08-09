import type { JSX } from "react";
import { AiFillRobot } from "react-icons/ai";

interface Props {
  className?: string;
}

export const AiIcon = ({ className }: Props): JSX.Element => (
  <AiFillRobot className={className} />
);
