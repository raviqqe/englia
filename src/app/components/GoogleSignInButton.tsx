import { FaGoogle } from "react-icons/fa";
import { SignInButton } from "./client";
import { AuthenticationProvider } from "@/domain";

export const GoogleSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaGoogle />}
    name="Google"
    provider={AuthenticationProvider.Google}
  />
);
