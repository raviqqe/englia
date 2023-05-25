import { FaPlus } from "react-icons/fa/index.esm.js";

interface Props {
  className?: string;
}

export const AddIcon = (props: Props): JSX.Element => <FaPlus {...props} />;
