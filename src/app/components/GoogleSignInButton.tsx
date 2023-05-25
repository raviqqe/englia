import { FaGoogle } from "react-icons/fa/index.esm.js";
import { SignInButton } from "./client.js";
import { AuthenticationProvider } from "@/domain.js";

export const GoogleSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaGoogle />}
    name="Google"
    provider={AuthenticationProvider.Google}
  />
);
