import { MdOutlineCancel } from "react-icons/md";
import { Button } from "@/app/components";

interface IProps {
  onClick: () => void;
}

export const CancelButton = ({ onClick }: IProps): JSX.Element => {
  return (
    <Button icon={<MdOutlineCancel />} onClick={onClick} theme="secondary">
      Cancel
    </Button>
  );
};
