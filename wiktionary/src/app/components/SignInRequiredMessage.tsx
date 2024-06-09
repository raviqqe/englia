import { Link } from "./Link.jsx";
import { Message } from "./Message.jsx";

interface Props {
  feature: string;
}

export const SignInRequiredMessage = ({ feature }: Props): JSX.Element => (
  <Message>
    Account sign-in is required for {feature}. Go to{" "}
    <Link href="/profile">a profile page</Link> and sign in.
  </Message>
);
