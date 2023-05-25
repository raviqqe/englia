import { FaApple } from "react-icons/fa/index.esm.js";
import { SignInButton } from "./client/SignInButton.jsx";
import { AuthenticationProvider } from "@/domain.js";

export const AppleSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaApple />}
    name="Apple"
    provider={AuthenticationProvider.Apple}
  />
);
