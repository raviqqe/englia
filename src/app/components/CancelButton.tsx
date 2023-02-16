import { MdOutlineCancel } from "react-icons/md";
import { Button } from "./Button";

interface IProps {
  disabled?: boolean;
  onClick: () => void;
}

export const CancelButton = (props: IProps): JSX.Element => (
  <Button icon={<MdOutlineCancel />} theme="secondary" {...props}>
    Cancel
  </Button>
);
