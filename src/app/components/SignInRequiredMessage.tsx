import { Link } from "./Link";
import { Message } from "./Message";

interface Props {
  feature: string;
}

export const SignInRequiredMessage = ({ feature }: Props): JSX.Element => (
  <Message>
    Account sign-in is required for {feature}. Go to{" "}
    <Link href="/profile">a profile page</Link> and sign in.
  </Message>
);
