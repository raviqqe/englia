import { FaMicrosoft } from "react-icons/fa/index.esm.js";
import { SignInButton } from "./client.js";
import { AuthenticationProvider } from "@/domain.js";

export const MicrosoftSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaMicrosoft />}
    name="Microsoft"
    provider={AuthenticationProvider.Microsoft}
  />
);
