import { FaMicrosoft } from "react-icons/fa";
import { SignInButton } from "./client/SignInButton.jsx";
import { AuthenticationProvider } from "@/domain.js";

export const MicrosoftSignInButton = (): JSX.Element => (
  <SignInButton
    icon={<FaMicrosoft />}
    name="Microsoft"
    provider={AuthenticationProvider.Microsoft}
  />
);
