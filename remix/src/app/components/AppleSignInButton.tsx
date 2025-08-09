import type { JSX } from "react";
import { FaApple } from "react-icons/fa";
import { SignInButton } from "./client/SignInButton.js";

export const AppleSignInButton = (): JSX.Element => (
  <SignInButton icon={<FaApple />} name="Apple" provider="apple" />
);
