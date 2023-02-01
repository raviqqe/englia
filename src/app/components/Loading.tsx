import { Message } from "./Message";
import { FiLoader } from "react-icons/fi";

export const Loading = (): JSX.Element => (
  <Message>
    <FiLoader />
    Loading...
  </Message>
);
