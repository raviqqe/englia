import { FaMicrosoft } from "react-icons/fa";
import { SignInButton } from "./client";
import { AuthenticationProvider } from "@/domain";

export const MicrosoftSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaMicrosoft />}
    name="Microsoft"
    provider={AuthenticationProvider.Microsoft}
  />
);
