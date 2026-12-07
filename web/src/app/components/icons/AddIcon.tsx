import type { JSX } from "react";
import { FaPlus } from "react-icons/fa";

interface Props {
  className?: string;
}

export const AddIcon = (props: Props): JSX.Element => <FaPlus {...props} />;
