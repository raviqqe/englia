import { FaPlus } from "react-icons/fa/index.js";

interface Props {
  className?: string;
}

export const AddIcon = (props: Props): JSX.Element => <FaPlus {...props} />;
