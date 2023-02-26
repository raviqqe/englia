import { FaPlus } from "react-icons/fa";

interface IProps {
  className?: string;
}

export const AddIcon = (props: IProps): JSX.Element => <FaPlus {...props} />;
