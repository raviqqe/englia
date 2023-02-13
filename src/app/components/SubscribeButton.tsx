import { RiHeartAddFill } from "react-icons/ri";
import { Button } from "@/app/components";

interface IProps {
  onClick: () => void;
}

export const SubscribeButton = ({ onClick }: IProps): JSX.Element => {
  return (
    <Button icon={<RiHeartAddFill />} onClick={onClick}>
      Subscribe
    </Button>
  );
};
