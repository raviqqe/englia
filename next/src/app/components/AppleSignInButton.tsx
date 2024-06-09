import { FaApple } from "react-icons/fa";
import { SignInButton } from "./client/SignInButton.jsx";
import { AuthenticationProvider } from "@dictionary/domain";

export const AppleSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaApple />}
    name="Apple"
    provider={AuthenticationProvider.Apple}
  />
);
