import { FaApple } from "react-icons/fa";
import { SignInButton } from "./client/SignInButton";
import { AuthenticationProvider } from "@/domain";

export const AppleSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaApple />}
    name="Apple"
    provider={AuthenticationProvider.Apple}
  />
);
