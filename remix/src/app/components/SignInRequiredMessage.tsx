import type { JSX } from "react";
import { Link } from "./Link.js";
import { Message } from "./Message.js";

interface Props {
  feature: string;
}

export const SignInRequiredMessage = ({ feature }: Props): JSX.Element => (
  <Message>
    Account sign-in is required for {feature}. Go to{" "}
    <Link to="/profile">a profile page</Link> and sign in.
  </Message>
);
