import { FaPlus } from "react-icons/fa/index";

interface IProps {
  className?: string;
}

export const AddIcon = (props: IProps): JSX.Element => <FaPlus {...props} />;
