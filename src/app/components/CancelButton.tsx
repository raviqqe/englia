import { MdOutlineCancel } from "react-icons/md";
import { Button } from "./Button";

interface IProps {
  onClick: () => void;
}

export const CancelButton = ({ onClick }: IProps): JSX.Element => (
  <Button icon={<MdOutlineCancel />} onClick={onClick} theme="secondary">
    Cancel
  </Button>
);
