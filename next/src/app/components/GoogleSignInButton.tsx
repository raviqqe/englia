import { FaGoogle } from "react-icons/fa";
import { SignInButton } from "./client/SignInButton.jsx";
import { AuthenticationProvider } from "@dictionary/domain";

export const GoogleSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaGoogle />}
    name="Google"
    provider={AuthenticationProvider.Google}
  />
);
