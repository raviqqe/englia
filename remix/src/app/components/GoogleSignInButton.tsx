import type { JSX } from "react";
import { FaGoogle } from "react-icons/fa";
import { SignInButton } from "./client/SignInButton.js";

export const GoogleSignInButton = (): JSX.Element => (
  <SignInButton icon={<FaGoogle />} name="Google" provider="google" />
);
