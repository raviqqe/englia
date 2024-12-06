import { AuthenticationProvider } from "@dictionary/domain";
import { type JSX } from "react";
import { FaMicrosoft } from "react-icons/fa";
import { SignInButton } from "./client/SignInButton.js";

export const MicrosoftSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaMicrosoft />}
    name="Microsoft"
    provider={AuthenticationProvider.Microsoft}
  />
);
