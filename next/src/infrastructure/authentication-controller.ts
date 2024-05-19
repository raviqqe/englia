import { type AuthenticationProvider } from "@/domain.js";

export interface AuthenticationController {
  signIn(provider: AuthenticationProvider): Promise<void>;
  signOut(): Promise<void>;
  deleteAccount(): Promise<void>;
  isSignedIn(): Promise<boolean>;
}
